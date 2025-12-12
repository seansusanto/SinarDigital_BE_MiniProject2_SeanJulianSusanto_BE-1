import prisma from "../utils/prismaClient.js";

export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { id: 'asc' }
    });
    res.json({ message: 'List of users', users });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
