const db = require('../persistence');
const { randomUUID } = require('crypto');
const uuid = randomUUID;
module.exports = async (req, res) => {
    const item = {
        id: uuid(),
        name: req.body.name,
        completed: false,
    };

    await db.storeItem(item);
    res.send(item);
};
