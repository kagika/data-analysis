require('datejs')

console.log(Date.today().toString("M/d/yyyy"))

function restApplication(...args){
    console.log(args)
    let obj = {
        users : [],
        merge_date : Date.today().toString("M/d/yyyy")
    }

    args.forEach(function(arr) {

        obj.users = [...obj.users, ...arr]
        
    })

}

restApplication(["titus", "victor"], ["kevin"], ["ben"], ["milka"])