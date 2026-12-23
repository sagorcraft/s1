const Todo = require('../model/todoModel');

const allTodoController = async (req, res) => {
    let data = await Todo.find({});

    if(!data) {
        return res.status(400).json({
            success : false,
            message : "Todo not found0"
        })
    }

    return res.status(200).json({
        success : true, 
        data : data
    })
}

module.exports = allTodoController;