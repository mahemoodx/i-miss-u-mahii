function discount(){
    return function(price){
        return price-price *(discount/100);
    
    };
}
let discounter=discount(10);
console.log(discounter(100));
