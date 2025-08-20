import { Request, Response } from "express";
import Habit from "../models/Habit";

export class HabitController {
  static createHabits = async (req: Request, res: Response) => {
    try {
      const { title, description, frequency, status } = req.body;

      const newHabit = {
        title,
        description: description || "",
        frequency,
        status
      };

      const habit = await Habit.create(newHabit);
      return res.status(201).json(habit);

    } catch (error) {
      console.error("Error creating habits:", error);
      throw error;
    }
  }

  static getHabits = async (req: Request, res: Response) => {
    try {
      const habits = await Habit.find({});
      return res.status(200).json(habits);
    } catch (error) {
      console.error("Error fetching habits:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  static getHabitById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
      const habit = await Habit.findById(id);
      if (!habit) {
        return res.status(404).json({ message: "Habit not found" });
      }
      return res.status(200).json(habit);
    } catch (error) {
      console.error("Error fetching habit by ID:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  static updateHabits = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { title, description, frequency, status } = req.body;

    try {
      const updatedHabit = await Habit.findByIdAndUpdate(
        id,
        {
          title: title || undefined,
          description: description || undefined,
          frequency: frequency || undefined,
          status: status !== undefined ? status : undefined
        },
        { new: true }
      );

      if (!updatedHabit) {
        return res.status(404).json({ message: "Habit not found" });
      }

      return res.status(200).json(updatedHabit);
    } catch (error) {
      console.error("Error updating habit:", error);
      return res.status(500).json({ message: "Error updating habit" });
    }
  };

  static deleteHabits = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
      const habit = await Habit.findByIdAndDelete(id);
      if (!habit) {
        return res.status(404).json({ message: "Habit not found" });
      }
      return res.status(200).json({ message: "Habit deleted successfully" });
    } catch (error) {
      console.error("Error deleting habit:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  static changeStatus = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
      const habit = await Habit.findById(id);
      if (!habit) {
        return res.status(404).json({ message: "Habit not found" });
      }
      habit.status = !habit.status;
      await habit.save();
      return res.status(200).json(habit);
    } catch (error) {
      console.error("Error changing habit status:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  static getFrequencyHabits = async (req: Request, res: Response) => {
    const { frequency } = req.params;
    try {
      const habits = await Habit.find({ frequency });
      if (habits.length === 0) {
        return res.status(404).json({ message: "No habits found for this frequency" });
      }
      return res.status(200).json(habits);
    } catch (error) {
      console.error("Error fetching habits by frequency:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  static getStatusHabits = async (req: Request, res: Response) => {
    const { status } = req.params;
    try {
      const habits = await Habit.find({ status });
      if (habits.length === 0) {
        return res.status(404).json({ message: "No habits found for this status" });
      }
      return res.status(200).json(habits);
    } catch (error) {
      console.error("Error fetching habits by status:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  static getTitleHabits = async (req: Request, res: Response) => {
    const { title } = req.query;

    if (!title || typeof title !== "string") {
      return res.status(400).json({ message: "Query parameter 'title' is required and must be a string" });
    }

    try {
      const habits = await Habit.find({ title: new RegExp(title as string, 'i') });
      if (habits.length === 0) {
        return res.status(404).json({ message: "No habits found with this title" });
      }
      return res.status(200).json(habits);
    } catch (error) {
      console.error("Error fetching habits by title:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }
}