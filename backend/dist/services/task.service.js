import { prisma } from "../lib/prisma.js";
export const getAllTasks = async () => {
    return await prisma.task.findMany({
        orderBy: { createdAt: "desc" },
    });
};
export const createTask = async (title, description) => {
    return await prisma.task.create({
        data: { title, description: description ?? null },
    });
};
export const toggleTaskStatus = async (id, completed) => {
    return await prisma.task.update({
        where: { id },
        data: { completed },
    });
};
export const deleteTask = async (id) => {
    return await prisma.task.delete({
        where: { id },
    });
};
