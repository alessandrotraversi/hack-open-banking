import axios from 'axios'

export async function balance () {
    const token = window.localStorage.getItem('lyze-token');
    const balancesUri = "https://gw.lyze.faas.orufin.io/pritish-api-banfico-com/node-aisp/api/providers/integrated/8a00828a762d0fbc01762d13e1920001/accounts/5fcd03edb01ef2001da27166/balances";

    try {
        const headers = {
            'x-app-id': '8a00828a762d0fbc017634d6a1c9001f',
            'x-user-id': 'rodolfo+hackathon@banfico.com',
            'Authorization': `Bearer ${token}`
        }

        const { data } = await axios.get(balancesUri, { headers });

        return data.balances[0].balanceAmount.amount;
    } catch (error) {
        console.log(error);

        if (error.response.status === 401) {
            alert('Your token has expired, you will be redirected to login page')
            window.localStorage.removeItem('lyze-token');
            window.location.reload();
        }
    }
}

export async function transactions () {
    const token = window.localStorage.getItem('lyze-token');
    const transactionsUri = "https://gw.lyze.faas.orufin.io/pritish-api-banfico-com/node-aisp/api/providers/integrated/8a00828a762d0fbc01762d13e1920001/accounts/5fcd03edb01ef2001da27166/transactions";

    try {
        const headers = {
            'x-app-id': '8a00828a762d0fbc017634d6a1c9001f',
            'x-user-id': 'rodolfo+hackathon@banfico.com',
            'Authorization': `Bearer ${token}`
        }

        const { data } = await axios.get(transactionsUri, { headers });
        return data;
    } catch (error) {
        console.log(error);

        if (error.response.status === 401) {
            alert('Your token has expired, you will be redirected to login page')
            window.localStorage.removeItem('lyze-token');
            window.location.reload();
        }
    }
}