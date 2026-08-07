import { getUserInfo } from "./users.service.js";

export const getUser = async (req, res) => {
    const user = await getUserInfo(req.params.id);
    res.json(user);
}