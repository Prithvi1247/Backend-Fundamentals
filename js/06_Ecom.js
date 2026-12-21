const orders = [
    {
        id: 101,
        customer: "Alex",
        product: "Laptop",
        price: 65000,
        quantity: 1,
        status: "delivered"
    },
    {
        id: 102,
        customer: "Sarah",
        product: "Headphones",
        price: 3000,
        quantity: 2,
        status: "pending"
    },
    {
        id: 103,
        customer: "John",
        product: "Keyboard",
        price: 2500,
        quantity: 1,
        status: "shipped"
    },
    {
        id: 104,
        customer: "Emma",
        product: "Monitor",
        price: 12000,
        quantity: 2,
        status: "delivered"
    },
    {
        id: 105,
        customer: "David",
        product: "Mouse",
        price: 1000,
        quantity: 3,
        status: "pending"
    }
];

// Return all orders matching the supplied status.
function getOrdersByStatus(orders, status){
    if(typeof status !== "string") return {success:false, message: "invalid status"};
    return orders.filter(order => order.status === status);
}

// Search by product name. Case-insensitive, partial matching.
function searchOrdersByProduct(orders, keyword){
    if(!keyword || typeof keyword !== "string") {return {success:false, message: "invalid status"};}

    // not implementing all types of validation to reduce redundancy
    const searchterm = keyword.trim().toLowerCase();
    return orders.filter((order)=>
        order.product.toLowerCase().includes(searchterm)
    )
}

// console.log( searchOrdersByProduct(orders,"HeaD"));

// Return the matching order, or an appropriate result if not found.

function getOrderById(orders, id){
    const result =  orders.filter( order => order.id === id );

    if(result.length === 0){
        return {
            success:false, message: "no order found"
        };
    }
    return result;

}
console.log(getOrderById(orders,104));

function calculateOrderValue(order){

    return order?.price * order?.quantity;
}

console.log(calculateOrderValue(orders[0]))
// Only count orders with status "delivered".
function calculateRevenue(orders){
    const delivered = orders.filter( o => o.status ==="delivered");

    const sum = delivered.reduce( (sum, order) => sum + order.price * order.quantity , 0 )

    return sum;
}

console.log( calculateRevenue(orders) );

function getMostExpensiveOrder(orders){

    let maxval = 0;
    let maxorder = null;

    orders.forEach(o => {
        if(maxval < o.price *o.quantity){
            maxval = o.price * o.quantity;
            maxorder = o;
        }
    });

    return maxorder;
}

console.log( getMostExpensiveOrder(orders) );
const ALLOWED_STATUS = ["pending", "shipped", "delivered", "cancelled"];

function updateOrderStatus(orders, id, newStatus){
    if (!ALLOWED_STATUS.includes(newStatus) ) return {
        success: false,
        message: "invalid status"
    }
    for(const o of orders){
        if(o.id === id){
            o.status = newStatus;
        }
    }

    return orders;
}

console.log( updateOrderStatus(orders, 101, "pending") )

// - Customer must be a non-empty string.
// - Product must be a non-empty string.
// - Price must be a positive number.
// - Quantity must be a positive integer.
// - Status must be one of the four allowed statuses.

function validateOrder(order){
    if( !(order) || !(order.customer) || !(order.price) || !((order).quantity) || !((order).status)) {
        return {
            success: false, message: "null input"
        };
    }

    if(order.customer.trim().length === 0  || order.product.trim().length === 0 || order.price < 0 || order.quantity < 0 || !Number.isInteger(order.quantity) ){
        return {
            success: false, message: "invalid input"
        };
    }

    if(!ALLOWED_STATUS.includes(order.status)){
        return {
            success: false, message: "invalid status"
        };
    }

    return {
        success:true, data : order
    };

}

let Id = 106;


function placeOrder(orders, newOrder){
    const validationOutput = validateOrder(newOrder);
    if(!validationOutput.success){
        console.log( validationOutput.message );
        return null;
    }

    const neworder = { id: Id++, ...newOrder};
    const neworders = [...orders, neworder];

    return neworders;
}

console.log(placeOrder(orders, {
    customer: 'Raj',
    product: 'Mouse',
    price: 1000,
    quantity: 3.1,
    status: 'pending'
  }))