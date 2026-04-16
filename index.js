require('datejs')

console.log(Date.today().toString("M/d/yyyy"))

function combineUsers(...args){
   
    let combinedObject = {
        users : [],
        merge_date : Date.today().toString("M/d/yyyy")
    }

    args.forEach(function(arr) {

        combinedObject.users = [...combinedObject.users, ...arr]

        
    })
    return combinedObject

}

combineUsers(["Jim3","Pam5","Dwight77"],["Michael6","Eleanor22","Chidi202"],["Jack_jack","Julia_Oreo", "Bill_bore"])
module.exports = { combineUsers };