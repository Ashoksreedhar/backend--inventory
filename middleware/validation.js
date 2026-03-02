const validateItem = (req, res, next) => {
    const { name, category, quantity, price } = req.body;

    if (!name || !category || !quantity || !price) {
        return res.status(400).json({ message: "FIELD MISSING - name,category,quantity,price" })

    }
    next();
}

export default validateItem;