const p = new Promise((resolve, reject) => {
    setTimeout(() => resolve('hello'), 2000)
})

p.then(result => console.log('ok'))
 .catch(err => console.log('error'))