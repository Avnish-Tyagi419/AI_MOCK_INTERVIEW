import User from "../models/User.js";

const getProfile = async (req, res) => {
    const id = req.user.id;

    try {

        console.log("Req Comes ::");

        const user = await User.findById(id);

        console.log(user);

        let photo = null;
        if (user.photo !== null) {
            photo = user.photo
        }

        let arr = user.name.split(' ');

        let nameTag = arr[0][0];

        if (arr.length > 1) {
            nameTag += arr[1][0];
        }

        let data = {
            name: user.name,
            email: user.email,
            role: user.role,
            experience: user.experience,
            nameTag: nameTag.toUpperCase(),
        }

        if (photo !== null) {
            data = { ...data, photo }
        }

        console.log("res goes");

        return res.status(200).json(data);

    } catch (e) {
        console.log(e.message);
        return res.status(500).json({ message: "Something Went Wrong" });
    }
}

const updateProfile = async (req, res) => {
    try {

        const id = req.user.id;

        const { name, role, experience } = req.body;

        console.log(name, role, experience, id);

        const user = await User.findByIdAndUpdate(id, {
            $set: {
                name: name,
                role: role,
                experience: experience,
            }
        });

        console.log(user);

        return res.status(200).json({ message: "Changes Saved Successfully" });

    } catch (e) {
        console.log(e.message);
        return res.status(500).json({ message: "Something Went wrong" });
    }
}

export { getProfile, updateProfile };