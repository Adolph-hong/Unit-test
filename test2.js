function safeDivide(a, b){
    if(a === 0 || b === 0){
        return null;
    }else{
        return Number((a / b).toFixed(1))
    }
}
module.exports = safeDivide;