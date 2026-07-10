import axios from 'axios';
import router from '@/system/engine/router';
import {setItem,getItem,removeItem} from '@/system/store/localstorage';
import { ElMessageBox } from 'element-plus';

const tokenKeys = [
	'authSignToken',
	'auth_sign_token',
	'signToken',
	'sign_token',
	'accessToken',
	'access_token',
	'memberToken',
	'member_token',
	'userToken',
	'user_token',
	'loginToken',
	'login_token',
	'thisToken',
	'this_token',
	'apiToken',
	'api_token',
	'fToken',
	'f_token',
	'token',
];

function cleanToken(token) {
	if (!token || typeof token !== 'string') return '';

	return token.replace(/^Bearer\s+/i, '').trim();
}

function findToken(data) {
	if (!data || typeof data !== 'object') return '';

	for (const key of tokenKeys) {
		const token = cleanToken(data[key]);

		if (token) return token;
	}

	for (const value of Object.values(data)) {
		if (value && typeof value === 'object') {
			const token = findToken(value);

			if (token) return token;
		}
	}

	return '';
}

function saveTokenFromResponse(response) {
	const headers = response.headers || {};
	const headerToken = cleanToken(
		headers['f-token']
		|| headers['f_token']
		|| headers['auth-sign-token']
		|| headers['authsigntoken']
		|| headers['x-auth-token']
		|| headers.authorization
	);
	const bodyToken = findToken(response.data);
	const token = headerToken || bodyToken;

	if (token) {
		setItem('authSignToken', token);
		removeItem('tokenExpire');
	}
}

function isTokenError(data) {
	return data.error == 'error_token_expired'
		|| data.error == 'error_token_invalid'
		|| data.error == 'error_token_mismatch'
		|| data.error == 'version_expired'
		|| data.error == 'token_expired'
		|| data.error == 'error.invalid_token_expired'
		|| data.error == 'error.invalid_token_mismatch'
		|| data.error == 'error.invalid_token_exists'
		|| data.error == 'error.invalid_token'
		|| data.error == 'error.invalid_token_empty';
}

function isShopSignedRequest(url = '') {
	return url.includes('/app/');
}

function isShopMemberRequest(url = '') {
	return url.includes('/app/account/profile')
		|| url.includes('/app/account/security')
		|| url.includes('/app/account/address')
		|| url.includes('/app/deposit/request')
		|| url.includes('/app/deposit/request/ajaxTable')
		|| url.includes('/app/transaction/withdraw')
		|| url.includes('/app/shopping/history')
		|| url.includes('/app/shopping/history/ajaxTable')
		|| url.includes('/app/shopping/favorite')
		|| url.includes('/app/shopping/favorite/ajaxTable')
		|| url.includes('/app/shopping/favorite/DBsubmit')
		|| url.includes('/app/shopping/follow')
		|| url.includes('/app/shopping/follow/ajaxTable')
		|| url.includes('/app/shopping/follow/DBsubmit')
		|| url.includes('/app/shopping/center/ajaxTable')
		|| url.includes('/app/shopping/center/loadMore')
		|| url.includes('/app/merchant/center')
		|| url.includes('/app/loan/request')
        || url.includes('/app/loan/request/ajaxTable')
        || url.includes('/app/loan/request/DBadd')
		|| url.includes('/app/shopping/cart')
		|| url.includes('/app/account/sign')
		|| url.includes('/app/account/sign/DBadd')
		|| url.includes('/app/account/sign');

}

const service = axios.create({
	// baseURL: process.env.BASE_API,
	timeout: 20000
});

service.interceptors.request.use(
	config =>{
		const token = getItem('authSignToken');
		let language = getItem('currenttemplateLanguage');
		language = (language == 'cn') ? 'cn' : language;

		if (token) {
			config.headers['f-token'] = token;

			if (isShopSignedRequest(config.url || '')) {
				config.headers['xspot'] = token;
			}
		} else {
			delete config.headers['f-token'];
			delete config.headers['xspot'];
		}
		config.headers['f-language'] = language;
		return config;
	}, error =>{
		router.push('/');
		return Promise.reject(error);
	}

);

service.interceptors.response.use(
	response =>{
		saveTokenFromResponse(response);

		const data = response.data;
		if(typeof data.maintenance !== 'undefined') {
			router.push('/maintenance');
			setItem('error_msg',data.error);
			return data;
		}else if(typeof data.code !== 'undefined' && (data.code == 1001 || data.code == 1002)){
			removeItem('authSignToken');
			router.push('/login');
			setItem('error_msg',data.message);
			return data;
		}else if(isTokenError(data)){
			if (isShopMemberRequest(response.config && response.config.url)) {
				setItem('error_msg',data.error);
				return data;
			}

			removeItem('authSignToken');
			setItem('tokenExpire','yes');
			router.push('/');
			setItem('error_msg',data.error);
			return data;
		}else if(typeof data.error_status !== 'undefined'){
			if (location.hostname !== "localhost" && !location.hostname.includes('192.168.')){
				removeItem('authSignToken');
				router.push('/nofound');
			}
			setItem('error_msg',data.error);
			return data;
		}else{
			return data;
		}

	},
	error =>{
		if (location.hostname !== "localhost" && !location.hostname.includes('192.168.')){
			removeItem('authSignToken');
			router.push('/login');
		}
		return Promise.reject(error);
	}

);


export default service;
