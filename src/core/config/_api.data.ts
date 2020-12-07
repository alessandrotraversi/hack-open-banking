// Balance
const balancesUri = "https://gw.lyze.faas.orufin.io/pritish-api-banfico-com/node-aisp/api/providers/integrated/8a00828a762d0fbc01762d13e1920001/accounts/5fcd03edb01ef2001da27166/balances"

// Transactions
const transactionsUri = "https://gw.lyze.faas.orufin.io/pritish-api-banfico-com/node-aisp/api/providers/integrated/8a00828a762d0fbc01762d13e1920001/accounts/5fcd03edb01ef2001da27166/transactions"

// Shared header
function returnHeaders (token: string) {
  const header = {
    'x-app-id': '8a00828a762d0fbc017634d6a1c9001f',
    'x-user-id': 'rodolfo+hackathon@banfico.com',
    'Authorization': `Bearer ${token}`
  }
  return header
}

export default {
  balancesUri,
  transactionsUri,
  returnHeaders
}