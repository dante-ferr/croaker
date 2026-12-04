import { Request, Response, NextFunction } from "express";
import ValidationError from "../errors/validationError.js";
import { croakLengthIssue } from "./croakLength.js";

// Must run before xss() so it sees the original, unescaped text.
const checkCroakLength =
  (maximumLength: number) => (req: Request, res: Response, next: NextFunction) => {
    const issue = croakLengthIssue(req.body?.croakText, maximumLength);
    if (issue) return next(new ValidationError("Invalid input data.", 400, { text: issue }));
    next();
  };

export default checkCroakLength;
