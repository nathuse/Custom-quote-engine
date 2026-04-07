let BASE_PRICES = {
    carbon: 50,
    stainless: 80,
    aluminum: 40
};

let MARKET_SURCHARGE = 1.1;

export default function handler(req, res){
    if (req.method !== "POST"){
        return res.status(405).json({error: "method not allowed"});
    }

    const {length, height, material } = req.body;

    if (!length || !height || !material) {
        return res.status(400).json({error: "missing parameters"});
    }

    if (isNaN(length) || isNaN(height)){
        return res.status(400).json({error: "length and height must be numbers "});
    }

    const basePrice = BASE_PRICES[material.toLowerCase()];

    if (!basePrice){
        return res.status(400).json({error: "invalid material type "});
    }

    let heightMultiplier = 1;

    if (height > 4) heightMultiplier = 1.5;
    else if (height > 2) heightMultiplier = 1.2;

    const price = 
    length * basePrice * heightMultiplier * MARKET_SURCHARGE;

    return res.status(200).json({
        price: price.toFixed(2),
    });
}