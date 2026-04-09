import express from "express";
import { StatusCodes } from "http-status-codes";
import { DB } from "../database/data.js";

export const entriesRouter = express.Router();

entriesRouter.get("/", async (request, response) => {
    try {
        const db = DB.getDb();
        
        const entries = await db.collection("entries").find().toArray();
        
        response.status(StatusCodes.OK).send(entries);
    }
    catch (error) {
        console.error("Error fetching entries", error);
        response.sendStatus(StatusCodes.INTERNAL_SERVER_ERROR);
    }
});

entriesRouter.post("/", async (request,response) => {
    try {
        const db = DB.getDb();
       
        const entry = request.body;

        entry.creationDate = new Date();
        entry.editDates = [];
        entry.impressionCount = 0;
        
        await db.collection('entries').insertOne(entry);
        response.status(StatusCodes.CREATED).send(entry);
    }
    catch (error) {
        console.error("Error adding entry", error);
        response.sendStatus(StatusCodes.INTERNAL_SERVER_ERROR);
    }
});