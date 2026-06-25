<template>
    <footer class="shop-footer">
        <div class="shop-footer-grid">
            <section class="shop-footer-links">
                <section v-for="column in footerColumns" :key="column.title" class="shop-footer-column">
                    <h3>{{ column.title }}</h3>
                    <a v-for="link in column.links" :key="link" href="#" @click.prevent>{{ link }}</a>
                </section>
            </section>

            <section class="shop-payment-panel">
    <div class="item-1">
        <div class="text-1">Kaedah pembayaran</div>

        <div class="wallet-list">
            <div class="wallet-item">
                <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAUWSURBVHgBpVddTBxVFP7uzOzOAFUhGn6EArVqbV+EauKDD5WXan9Q2tQHI0n9iTYxVtSkRo1JaaI+2YTaJxOtNP4kVSNI+FFekJj4VsAYS7RqV2gLVOOuppTZ3dm5PffO7LLD7M5M25Pszsy9557vnO+ee+69DBElOVBdDSPbpTBs4wxtYGgFR7XsZEjRe4IxzNg5TMKMDdbsSaWi2GWhwGNGq6KoPQT6VAEwimGGfjuXO1Kzw0wE6pXrEBErldnDHHgZNyBMQZ99OXakHCMlHRBRM0WZoO5WBBnXqZtZ4OZ5hEiC27mOUmwoPvDxqrZI4EYTjK2DMNpHyJH1CBEKSJ1IjlS1+ex4wCNH3gDjvnF6Nslvbs7DnHoYPL2AEPExUXBAzDmrzEyHg1Pk7WNgFU2edp4+j/TUDthRpuNKrD2fE4UpEAkXjfZhH3jeMb19GIreghBpVdYJLHec+HOoV88FjWJ6M9E+UqC9nHDzL6Snd4cyQVOxQUyFZEBR1cPB4OuJ9iEfuLU0DOvCgFfXaCEmRomJkMRkqlzeLDlBc5/JJsvqSdpHfZmenfsc2T965Ht88wfQ6vd6+vmKYKITdnq+nOkU5cIGBWa2CwGiVD8IxOqKXaLIh1xwS/4ysweIiVNex/XbwW5+IMi0U9oVFduCtHKLp5A58wp4Li2/raVv6PtZFzwv5MTZV6VjDjpD5vfXkPv7SwQGR/uK+np3vJfe6+Hxvg6xlkOwkz/QFwe/8jOQ/hc88x8yvx6kNscZre5JoGIz9f9CX1kCpBVibCQ2PoZ18SM4Oa5Ba3qDhpylIC6v8YA0UuNVyeJNhumNTnWraCFDXyHz24sFQOFMvnRoDc8gfs9RoihN0b8Ja+GET0eAx7d8SI4+RnVizq0TF4tdSCkecJlwDrgc3rgP8bv76E3Na8h/9bbHEbvrXadJ1aUjWkO3RwesksYel+BOYM3u6mgtdqDauxdwjX5r9icZUNzTxGI6rSJjtcHOEhPcO46mBIqxpk3YtjwtijxM5LHSCZgznfR0aLIWh4jeg2JN5ZGc9oVPKBcOOcAy4d6Cdekz14jrCM/KfMktjjqfRL05JZalp0ClWOq7Kqr/8OxSzGiGWvs8rLle12NO03EAyrr7yegLhTa1tpuYoGW58Kkbzk1E+zFK3klaESfzdCG28W1Y88flfrGGkBmWHKvsZwrbj7IiwJ9DfNN7MjprcZDWvXBiZY2xGBWkfprznTIx02deQu6fLwo2Sh09GEe/WAjfI0DUW/ciduc7BWq1+i6K8ihWEzMPfoLAd7mDdOhb3odWu68QaimxOSYVGLHB4jzwKS3PAplLnjat8QlZfqUTAvyOPgLf7Ubqxmwtwf7/RwQKHV6d3fDbqj7KpZ5yeqK4yG1Y99QrqhNU6TSdwB/1tPOVP2FO76Q5X0JZm0T/LY8sPx19O6ZdztgqTkG1QWqy4JintweCS73i7Vi8cM6OBQ6gfd6c7qLnhQCdc7LahYITVv5YtlqIdK2XuhKBA1dmyYldBLBYoo9oP+0rtaUkgRWB5UjBgZqOVIrbdkeoE4IJeQBdTUxJ+xTNeSY4cuQPpUV3BN/6kMdyzgfCz4ebaNP6mpaJifRPnZEipyq/p2b78ozHTinNyMdzSkyiJHTOcS0XEyEyKePx9iiJGSXh5DG8zB0x0uWUCk4v3fH2I6pQYeMWToLl+q77cupzxL2e0+tD5My9Ja/nnK7n/Nqu51cBzU5FSnf/QIMAAAAASUVORK5CYII=">
                <div class="text-1">Binance</div>
            </div>

            <div class="wallet-item">
                <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAOISURBVHgBxZdZSFRRGMf/c1WqqcyKaorMSysE1RAFLZBFRbTPQxtFC9VDBEXQSxShEQhC5PIQbZJGC6aCIBLmNkZpRZRCD4bmjLnguI7mjKOjczrnzp3R2zjXe8aBfvDNPefMd+/3nf+5Z7k6aIQQEkMvJmrx1IzURGox8t92alZq1dQqqOXrdDo7wgENLFJLodZD+HjG7kWosB7LgSdLiqwed68tJHxYiFY1qKORhDf42CSMYe15dm4R4cRCgilBvGNu0fqkoSE3Wb/pOMnLe0c4sZAx74QwJocEeKeWJppbbOjs6Eb6g1dwDQ6CA1GONZqALMs1cPCzrhEejwf1v5pQUvoJnFzzDYVPgQRwUlxSKV11OqCy6jtCQOqwII/HOZ47m6j85oov/npdfRNC4CyLzRQwgZP7KVlob+/2123tXQgBaWlnCcTz3PX8RQHe5BYp2qKjZyJE4lkCRq3er7Pf4m7SQwiCTtG+Z9dm6To4QsCJkSUgavEsK/+MpOQncLmUU85gmA/T4Z1S2dzqROoPrk1QjMTolhqUtrYO3LydDru9T9EuCAJu3biA2MULpHqe1YGPbQOYNyUCp1ZoGpYYQYtXUnIGWlptAe2XL52A6ZC392UtA/hAgzMe1/bCOaxtOFgCqpo5nC4Ul1YGtG/dYsSVyyelsm1gBMk13fC9GZ2uERQ2OaABO0vAquZhpmPf3+9UtBkWzEVy0nXo9VOlegbtcbNjWOHztcMFDVhZAjVqHg2NrQFtp08eRNyShd7/+9zIaegP8OmiKmigmiVgVvPQT5uqqHsIwd592/z1p7V9GPIEjnfUP1M1CBUsgXyovAcbN6xmm5W/Pm/ubKxYtkQqu+m8/9Y5/k4YOyMKGsgX5NNrVjCPtWtWQYxb5K+73aNj3eIcxm+HO+Aelu+xpTMwAZkstm8apqp5Xjx/FD4R7L1/0Gbzrv1M5khdoNQH4qZjefSECtxhP1ICNBMrvaQF8zx35hB279oildkyXFpWJZUN+kisnKUMJM6Mwg3jbExAmhxTcSJKhMqUzHiUiP37vPtWdk6RtCRH0M6fpiseEyeCKnEgVo+XOwyYQ1dCFaxyrECIhkNpQaGZmI5cJQUF5f62ezXd5H2rk2g8D4pQg/zPYzmPEiEEF8ED8R7TU8nkYc/g+zQbR41MwkePHFic6Pma1kufIvCeH7dTW4cwfZ7/BQUYp8Xz117dAAAAAElFTkSuQmCC">
                <div class="text-1">Huobi</div>
            </div>

            <div class="wallet-item">
                <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAH/SURBVHgBxZchb8JAFMf/LBMYEggkOHKOoMYEehMEuyEQqPERmEJu+wRjEjUm8AsawfBkQ5KQUIMD2kCCICTsHly3Qq+hhdL+kn9DH333Xu/u3V0DsE+Y657rhivNxYSN0LgUrh+uL65PYXMFxvXKpXKtHehd+B5NWARen6hX/PeUbRjX0IXguoZw0Btpl4Mbk0gfCs7OFNyyJwKG3zRO3/oDnU4HqVTKlGGv10M2m4WMRqOBXC5nsk+nUySTSf1W4bqGqJJLw3NPxuzi8ThisZipMcYYrAiFQlKfYDC404SI9Ug3FwZjGd5RFjH/EniC95T1BGjsS/CeB4pNCdzDHzZLO03CG9m/3W4Xo9HIZF8sFigWi9IWNU1Du9022cfjMSzYxKbSs13LhUJhbUWlUnG6LnzTEDD4B9MnoV+EL+AzlIBrB4cj0CgBBf6h0GZUx3ZR2KFWqyGRSJg8VqsVWq2WtLVMJoNIJGKyL5dL5PN5mUudLiVISqTf70tLbTAYWJZVs9mU+szncyufEg2BqwdIh3zqk/AD3lOHmIREFd7zQhc9AYXrDd7xJmLunIieue4glmbaQKLRqMlTVVXLVieTyUb7zGYz460iYklh8PhQKsPXY/m5esLWm+9Du2TVheBVnLjjMmxr1klQVQRmhxoPwD765/kt1xVc+jz/BQeYmdw0lXKYAAAAAElFTkSuQmCC">
                <div class="text-1">OKX</div>
            </div>

            <div class="wallet-item">
                <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAX8SURBVHgBvVdrUFRlGH6+bxckDF3FwEBhxcuWFwSvOalIY43UlFBamjmGTdaf1D+Z1UwsY3b70cCPphlnKv3VFDNeGhtFLUWddMoUwRuoeLiEXFxZWGCB3XNO7/fB7p5dFlnT6d3ZPWff97zX732f7zsMEZLVvs+CqJhccJYFnWcwBquJwyJkqganrkMBQzk0tQyenv2KPc8ZiV02rOPPD1mhsy306JvQdQsip93w6IWKPUfBfwlAZhwdW0BOt+JBiLEi9HUXDlWRsAHIrDV2XNzinqTfy4yRFKpGdrhqDNK07jySAWj7wjnXaKHjY8zIS5+AaQmPIiE2ilaHwdXjxdlaB45Wt6K1u4/ahIUPAmqe8vEL5UMGYLVT5lGUua5bQ7UXTLRg69IpWJgaP5QDSefqHSgovYYrza7BQiYqgaBKsIBz2eUXqKpWo45X01G4fBryn0qj5Ry21H7adaYGO45VwcxZmCB6Mn09wX18zTyiQKfMdQQ+Zqah5I152Lho8n05F7RpURpK1s+XNow2hQ/hKxAP+kuvm7RbRgOivb7MmY41c614EDpQ0YDNByoQGj9T+yZRFRRZAc2sFYQqrp6V9MDOBa2khn2ZbIWSxsxyvJlYe90U3RYkpHU/9V42UsfE4mFQk6sHWd+cQK9XM7Kdogpc5dG5oQrP2RIfmnNB4+NisMQ6NpRtUbkplzMOwnZaccP3lfRkPGx6cWYSQv0wbsriTNUyoFNpBr6apsI27lG/ohjDkzeaUdfWPchoOc38+TrHIH6Ty43fq5vgUQMln5s8Rto2+mKqN8PMGI2eHlBW6U+SJVD+7b9cwM8XG2QZD769FAl0FVRyQcEHBytlJl+vzETu7ImSX9/WhZxdJ9HR48Fb860oeD5d8seOHAEu/ARNA7NyQrWgHc5MD5gM4PFXXZtEvpbOXlxuDPRqZWM7QTM1LFk8Vx/gX291obPXK3VKqQo+iqK9Wx8MJRazHHhjCUJIgIdProY+5tfTDazA8wgHXkZfJOearjmNSIUwTvyy4MgMOgEZg4GvaSE6wahIek6uyV3K6E8N8aMHex10FznpIZUm24SEqnaxfxkwtFV9COZQOsPZCsjLOQV1wsjlVMQ7Xb1SKsborrzvL7OD9nofNRO6+XRaO91+vv95+rrcHnT3eSW/qcNNHBYUAX3KTGOfWaPQ33fJQYzPyHmab7dXxc7Dlag1zP/fxBdjeqCiHiUX6/1baS2NXisFVNXcgeKTVXAPOO2lBCppcsRIflZ6CY6BxHzkYixftmnKJ3uL6LIF/ycxtruuMC/fLO4JDIo0TZMBiIgW0KnnjOLAiifG449bdzArcRTiCEhO17Rg9ewUWcCjVU2IMXO5wYj/tsficKqmFa9mpsiZP1bdLFF0emIcppKs5k4XfrsewAXCiUJ5FT9iX6Y1KZYSKvFLM5Lx/jKbLGu0ieGjnHTcbOnAa5mpOHK1EVeb2rGWtuoMgtesKQmwk7zithMbF6TB2d2LQ1f+wYfLpyN5VAxeJ53vztzA5iybf1xpty3u92k4EXFuslMqikC3bFsS5qTES1QT6e2/1ICbji7UOjqxYeFkrJuT6lfc9PRUNLe7qfn68CQFZBsXh3XzJtFB1QNRm3MNbYSYTEK03t97itlMvnx+fTfijMZNPJvASTlOEPrV0cvY9uwMeRL20fr5afj0cAV+vdIIbWCOdlCj3nX3ISttHBzU6Xsr6/H92ZtopwC4H/h1iXrCtvBhfEcwGfvCeeIn55jFq8omxI9cUXrttuXx0bFopOw8hMEiA3Gw2LZ8JlroOvqRaFRS2Z3dHhyjZVkydTz2/FmDdxbbsGxKIr49XY1OmgadSip20viRI5RL9Y48Zceqa0G9iDBktf9o1dSosMdz/yjfDzFGmXso87VKqIiHe148yE2mTNIsHiS8T+e0VMXc5coM51zGNpwB63aqhslsJ9TagAiJjvC0xvoe7lWLlC/CO444AH8gW3+wqLH0es74MgLs2eIgQ2zfWYJez5lCbVau6Z6yqG56PS/Kj+j1/F+jIQCmm4sB8wAAAABJRU5ErkJggg==">
                <div class="text-1">KraKen</div>
            </div>

            <div class="wallet-item">
                <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAO/SURBVHgBzVdbSFRRFF3njvQiwiiICmKEPnpB00f0U9mDCPqoySijB9mDPoqyBxVUlFNfReQjqp9Sy14q6Pwk9lFqGEUR2kcIFTZG0dOSolDRu9vn3jG9nnPv3FE/WnCH4ex9ztrn7H323kfAL8KUCnSHYQTSQQhBUJBHU+PSNpCIQaCRdepgBqKIijY/y4qEGmEmMpANUFYfQj9LF8NsjyA6MuapBXfiVCY+ycT7MCiIPJiIuJ2IcCHnXVMN/wtiaBCD2bFYdxqGohruDA0xOay1jOE11tr94DyBZHZO8U/CgF8oJyH6kLPPqcGLfNQwYOMCgVVzgVAaMG4MczP5x1ag6QNQ9ohwvZbvARIZIeb0xESvARmU6xVwe1YIHFsDTEhwD2KfgFPlQFEteWhxYFaI/b0G2Ef/1k39zEaBwxlICuejwMESDyPMjjTpCtt71nXT49zm5MklDoSBs5s80owYZp22iPv+h05ny0KgODtxrvJCdiGh4K5W1MaxkGZY6VWDAPPmrNeT36ojLDlBmJBlf+nHCeX1WlUczRBW8GrAG+8OBzAjwmkWyv2Uu89aqhoQuUPYW8jB9hX43Wl/Ld+A8se2fNEs55zRI4B3rPu8WWeD0WZwUQnpROvmq+Tl9YScMujzJ49FSoHbdWrgrZzr4kYuagb/BHWyaZPUsUv34F2+WHblvjocCqI3aTn0KZgCXYUzgUnjVP2m90iIJ2+AeYedbF3dcDM8NQUuIPI31h/tHVB2mxKIj2mMkAbIlOg8Bb4brb+AycOdyrOmAA9ewhMLZwA1p51MLZ85v+/SWi+DkHOzBs9eq2M7lwm9L3vAsl3L1W3KOqHXF5wJTXqhk1U1qEyZCzg3ZLoYQbZs7XxVVFrvYjW3cDITZnEmLOovk8mj+bLQFh+ZdC5W07+gnMmu2cE5Y0O6qhvj45+6m9CttcHc2pOKZSFSqPauAPK3Dy4Vb7tAXBldhKYYa1h1meiaTl5QxQWlwkfouyC30oNcNq3MbVdDMvLc1I7c5NJambwR53jOgRIPBdkxo6eZinJPT5TvpnvwBrC1gCx/JsIXvtTZVwmHeI5r1pRc8bYsqZZMVsjNXKQyuU5M51Q9cTxvhA/n+0/g6SugupFQ8hD40wkvuLRkthEDa0oF/Dxx4uTOptTZz0pXmF2rLcVEEPHZBpIg57X7vQ3+w4eJhHUS7CePwPQNuYblc/0b0d/jVJg5EGIL/MPOLdSZN/DHqWqI/TwXYhFPm80zg3A8z/mYhWiEyc9z+H+e/wUx9GmVsneXiwAAAABJRU5ErkJggg==">
                <div class="text-1">Coinbase</div>
            </div>

            <div class="wallet-item">
                <img src="data:image/png;base64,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">
                <div class="text-1">MetaMask</div>
            </div>

            <div class="wallet-item">
                <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAT3SURBVHgBrVdvTFVlGP+9771ckeulg39WBo3rELA/INR0KEugWOtbXDWQPoS0bH1olVurpRawdDRXE75VWur6gKjtkn1w08mfllDLhKRyidiVYjIYcARE4HrO6XkP3L+ce+9B+W3n3PPnvc/v9z7neZ/neRlMQjpaLVkSHSUa1wq4hhwNzAlo0uxbJjNoHo2xLqhKmzI22SRXVstm7LJYA6SGWqc13vaOpmFngNCMZXZMmZqpkcs/9EQdFumFmDGXHFVM097FA4AxVndP5jVy5W7ZtAAxa8sSWwvN2IlFAfMo0zNFRt7g88hPHsxZXHIBTZ/QKrIdVYA+c6vFvVDyJFs8dmfmYUPSo4gmQiXbgiP4qf8T6FH+kKNzoeTJ8cvw/ZYyOO0SVIrUPd2tONJ7Oco/6HPc5rm+mPB7QARcMLmVtNVmF+HbvJeQ7lhhTL40QK7bYAwHsgqxK+3pyPzEYZXUKr8ccZoNurh/god9/OQWvJ2xQb++PjGCjee+0QmMZh4OhTzxUXcbvur9DZGgTHvXiKDUPWCx2arCB6yOt/uvU+1JIcGSvNQ+j1y43wcLCd2fVYA30p5BJNCE9eXNJfchCUzbCZPIcCzHmWd3hJBfGx9B9tkv8HVvp/8ZnxPxZmQRFdLRQxK3qN4SLIC8YZOLPBJKXtp+GgPTk9hzpRmHw0TUZBeiPDXLyByldm8JedZSADPk9sjk/02O6/cKHftIxJEgERY6Ni5fbWhT45zqCtNyEAOcYq8hf+s88peDyH0QIvaSiM+vtuv3o9NTaOz7y9gwFTUr/TgRAxZaLKnL5pP3E7kIve2PPQHX6nRcGRvEp4JYLMerF3F+sA9D0xO4eee2oV2al9NKJ/MVjvD32DBKO77TyQWS4pag5vF8PGJPxIvJa9E3OYYTfX+S1zgujfTHMidxLBBU3fTkEVh0DLa4OP/dXeWe/1oLGWcM6i1gqnHwQayEk/nbkZLg0I3L3im8d/k8mof68MkfP+LcwA39ucgL6xJXIoUSVhTIwgOeWKQis3kmRgMilpGITduQTCIEztzqQelPp1Df8ysmFS+s5KXP1hfj4vMVaC+uRMGqVEO7JFRkQu13xIBKR3m7G547AWdlJq7A6SARcwZ18gNZRXgtbXZx2eNscKWsM7RLQ7s403grTKCH6sErHU0hIjJIxCkSkTInwqpnvyK8npYbEE+qLgz0GhtV1TaucN5kNg6ujQ+jvMM9T0Tj5m1ITUjE/qeKqBIGk2vY292CH25dN7SnjMU1cdml1+XjMIkeygFlYSIyqVy3Pvcqdq0NJd9HFfFwpN6A4ZjoCfRlqDJvXfj7vslA8vCQ+4OXUy+J2BEmwkH5IJw8ajmGt0b8ilSNqcYLckLZC0l0mecb8MtwP1baEnCDSN66dBbjFN3BGJm5i+bBmyh+eA0kasmCyWP1AoT60a0fnACCWzIqy1xTO9kCW7J0WpINm13+lkyQfxmFnDY0HpWN58qu2Y1LSFsuuWudXLO1LFRECgVgKdWDdkq9Pw/9G4Oc2nNXoD2fty+Q3AdzuGZxs0Vty33kikt2vd8V/Nx4Y3KfnohOHjpzHwyLkRioMi7WVD0eHPWz39x4jxh7c0resGjWahpaAZPQ9N2yclxhSl0kYtMCAkJo46ImlFACLySC9fRXJ5vbLQtCOnvIWhdTWZvCx5t8UR4L/wN05xJnn6g38AAAAABJRU5ErkJggg==">
                <div class="text-1">KuCoin</div>
            </div>

            <div class="wallet-item">
                <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAT5SURBVHgBtVfNbxtFFP/NzO7adT7qJE3aRIU6AkrIARwuDYeQBIkekEDJkVMRBw5cKBKnXpL+A6g5IiQoEgc4EVGJSnBIgvhSpSoJlULaCsVSv9KGNA6O7ay9O8ObsZ04qb3elvRZY8/uvHm/9z1jhpAUT4zE7RZ/jEk+zBiSiiHBFOJ6jeZpmqeUwoJScq6YE9Pp1Gw6jFzWiOFY30hCCfmR4uy9CmAYImUucp+dX12eTeFJFNAWR1oxQaBn8T+IAC7kBc6nF2p7pKYCcbLacdgMTRM4GEoVCmo0XcMbjyjQ2T+ShMW/O0DwHSXgyfG1pdmFugrEkyMJW/IZVQWuGVSA1DDrKPPQPFXkcpTCkdq/rsHjQvF5tt9yheBUDbNehUSPKZ/JgUpO8AqfJfkEq+X2RnUSZp3teUxorD3bjethrzDGdpRWUu5s4pxDSgVWsYJqTO/kTL/XfBJM8zRH4Xc1gdMvswTY9ftAxi3vJx5WCpje7zG/V4fC0gKFEhPKLNQ2QoOjal0L8iMC3ss9cPu74L3QBXa4CR69Y5rPYnBWHqK5SBsWb5X3lxUv221LW5f3WaZjT9ZvIARRx4OM2ii8eRLuGy/Cj1kkquw1ahjaddpIZ3ULgob129+w5+/UE5cuotjLCXzM7GowFLmx2HsE2XOnkXu7H7LJKoer9Kkkm30vA+fyEvLJbvBNN0hmXBA2pwANN7JcknTvRAeyH74GrytmXLE/XNoP9voWnM9+gXu6z4QCa1uBcgl82KK4JFmDVBaWjewHg1AtUcKuwUvaOP/kEJn6Gd6pZ1HsaQHzFURmmzTj9QXToab9mEAAaUML77yEQkcEtWrOxHx5HZHPf4UiL+Xf6jd87PZD+hEIblNUkuSIeCALWVcYeIaAxE4Wm29KOlFQiP50E7HLN+DFBLbePwUlhFmz1/KQitM+GSQ9bpGYIAb4bRZcE3e1x+rIX+tgl67h0M1NbLdH4H4yDL/ZNupxyhF27W4peRvIJwXoMoH65zw73mGEMhIqsgUjOPrHLVg31k2cC+0O3I+H4HU27Sq5kYN95TZCXDfSOgdSNJJ1We5m0PLp78C9TYh0nnKKmX6gv9zkUbjvJuG3N+luZRJUp1zkz1UIvyG4ORcsCbnIGK+vAFnDaRii9qojyo8fRv71E3CHekv5oModSD9t5OFcWirx0ZABetDSArUyNksOPoMAYi0OlVYrQMN//gi8V4/pA6KqtZakic1tOF9chZ8plM4JFVwDdN7MUSsei4P7KwjKg9YIts4NAW0xY+wjeU1I9noOzpdXIVL/mnCEIplpE9ury9vR7pPdBDNYl9H1EblyB6otiuLRZmrL2uPaweS7tIvYD9dx6OtFqAfZxmm3SxfT8z9+Wz6OxxJlLwQSI/N9h0rsuU46DamRUoLaD3LwtCLsMaA1SUHH8XTKFCl5IR3t6WsjIYNaUL2hE41TVjFyt7ifBc95JvPZYw7O1NTG/PffaOzdRu3zSV0WusSe6iAM6VuTO16t9ooJhVAzOPgbcYVS8Nmodn3lxZ6jyixwNk5qpnDQpAz4eDW4ptp/TExSYoZWEzgocInR/eCaah7WhlFigKZTylwtnnxoGVpWLXBNDWtHe0MKTFL2nkFYUkjTNe0r7uNCPeDQClQpQh0TY1SFI6TMKwSSoN3xCiDNqYLYArl0DkU5TcCh/p7/B6Z5NEGfcuiZAAAAAElFTkSuQmCC">
                <div class="text-1">Bitfinex</div>
            </div>
        </div>
    </div>
</section>
        </div>

        <div class="shop-container shop-footer-bottom">
            <span>© 2026 Shop Demo. Hak cipta terpelihara.</span>
            <span>Direka untuk pengalaman membeli-belah yang lebih mudah.</span>
        </div>
    </footer>
</template>

<script>
export default {
    name: 'ShopFooterBar',

    data() {
        return {
            footerColumns: [
    {
        title: 'Perkhidmatan pelanggan',
        links: ['Perkhidmatan pelanggan dalam talian', 'Hubungi kami'],
    },
    {
        title: 'Pulangan dan pertukaran',
        links: ['Dasar Privasi', 'Dasar Pulangan', 'Penghantaran dan pickup', 'Dasar Penjual'],
    },
    {
        title: 'Pusat Pengguna',
        links: ['Pendaftaran Pengguna', 'Pertanyaan pesanan', 'Koleksi Produk', 'Dompet saya'],
    },
    {
        title: 'Mengenai kita',
        links: ['Mengenai kita', 'Pengambilan', 'Berita', 'Kenyataan hamba moden'],
    },
],
        }
    },
}
</script>