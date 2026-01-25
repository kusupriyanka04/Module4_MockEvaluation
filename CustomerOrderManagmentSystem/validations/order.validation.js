export const validateOrder = ({ product_name, quantity, price, customerId })=> {
    if(!product_name || !quantity || !price || !customerId)
        return "product_name, quantity, price and customerIdare required";
    return null;
};