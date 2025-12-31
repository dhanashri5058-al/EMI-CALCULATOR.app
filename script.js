var emiForm = document.querySelector('#emiForm')
var resultDiv = document.querySelector('.container .result')
var interest = document.querySelector('#interest')
var repay = document.querySelector('#repay')
var emi = document.querySelector('#emi')

resultDiv.style.display = 'none'

emiForm.addEventListener('submit', (e) => {
    e.preventDefault()

    const formData = new FormData(emiForm)

    let p = parseFloat(formData.get('loanAmt'))
    let annualRate = parseFloat(formData.get('rate'))
    let years = parseFloat(formData.get('tenure'))

    let r = annualRate / 12 / 100
    let n = years * 12

    const emi2 = (p * r * Math.pow(1 + r, n)) /
                 (Math.pow(1 + r, n) - 1)

    resultDiv.style.display = 'block'
    emi.innerHTML = emi2.toFixed(2)
    repay.innerHTML = (emi2 * n).toFixed(2)
    interest.innerHTML = ((emi2 * n) - p).toFixed(2)
})
