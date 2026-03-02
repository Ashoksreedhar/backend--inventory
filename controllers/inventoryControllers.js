import inventory from "../model/inventoryData.js"


//All-items
export const getAllItems = (req, res, next) => {

    try {
        res.status(200).json({message:"All items", data: inventory })
    } catch (error) {
        next(error)
    }

}


//Single-items-show
export const getItem = (req, res, next) => {
    try {
        const item = inventory.find((i) => i.id === parseInt(req.params.id));
        if (!item) {
            return next({ status: 404, message: "Item not found" })
        }
        res.status(200).json({message:"Item founded successfully", data: item })
    } catch (error) {
        next(error)
    }

}


//Add-items
export const addItem = (req, res, next) => {
    try {
        const { name, category, quantity, price } = req.body;
        const newItem = {
            id: inventory.length + 1,
            name,
            category,
            quantity,
            price
        }
        inventory.push(newItem);
        res.status(201).json({message:"Item added successfully", data: newItem })
    } catch (error) {
        next(error)
    }

}


//Update-items

export const updateItem = (req, res, next) => {
    try {
        const index = inventory.findIndex((i) => i.id === parseInt(req.params.id));
        if (index === -1) {
            return next({ status: 404, message: "Item not found" })
        }
        inventory[index] = { ...inventory[index], ...req.body };
        res.status(200).json({message:"Item updated successfully", data: inventory[index] });
    } catch (error) {
        next(error)
    }

}


//delete-item

export const deleteItem = (req, res, next) => {
    try {
        const index = inventory.findIndex((i) => i.id === parseInt(req.params.id));
        if (index === -1) {
            return next({ status: 404, message: "Item not found" })
        }
        inventory.splice(index, 1);
        res.status(200).json({ message: "Item deleted" })
    } catch (error) {
        next(error)
    }


}

//filter & search

export const filterItems = (req, res, next) => {
    try {
        const { category, quantity, name } = req.query;
        let result = inventory;

        if (category) {
            result = result.filter((i) =>
                i.category.toLowerCase() === category.toLowerCase()
            );
        }

        if (quantity) {
            result = result.filter((i) => i.quantity >= parseInt(quantity));
        }

        if (name) {
            result = result.filter((i) =>
                i.name.toLowerCase().includes(name.toLowerCase())
            );
        }
        res.status(200).json({ data: result });
    } catch (error) {
        next(error)

    }
}