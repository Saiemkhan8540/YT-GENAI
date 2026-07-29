const pdfParse = require("pdf-parse");
const { generateInterviewReport, generateResumePdf } = require("../services/ai.service");
const interviewReportModel = require("../models/interviewReport.model");

/**
 * @description Controller to generate interview report
 */
async function generateInterViewReportController(req, res) {
    try {
        let resumeText = "";

        // Standard way to use pdf-parse
        if (req.file && req.file.buffer) {
            // This is the standard, official way to use this library
            const data = await pdfParse(req.file.buffer);
            resumeText = data.text;
        }

        const { selfDescription, jobDescription } = req.body;

        const interViewReportByAi = await generateInterviewReport({
            resume: resumeText,
            selfDescription,
            jobDescription
        });

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeText,
            selfDescription,
            jobDescription,
            ...interViewReportByAi,
            title: interViewReportByAi.title || "Custom Interview Plan"
        });

        res.status(201).json({
            message: "Interview report generated successfully.",
            interviewReport
        });

    } catch (error) {
        console.error("Interview report generation failed:", {
            status: error?.status || error?.response?.status,
            message: error?.message,
            stack: error?.stack,
        });
        const providerStatus = error?.status || error?.response?.status;
        const status = [429, 500, 502, 503, 504].includes(providerStatus) ? 503 : 500;
        const message = status === 503
            ? "AI service is temporarily unavailable. Please try again in a moment."
            : "Could not generate the interview report. Check the backend logs for details.";
        // `message` is safe for users; `detail` lets the frontend show the
        // concrete configuration/validation error instead of a misleading
        // generic "AI busy" alert.
        res.status(status).json({ message, detail: error?.message });
    }
}

/**
 * @description Controller to get interview report by interviewId.
 */
async function getInterviewReportByIdController(req, res) {
    try {
        const { interviewId } = req.params;
        const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id });

        if (!interviewReport) {
            return res.status(404).json({ message: "Interview report not found." });
        }

        res.status(200).json({
            message: "Interview report fetched successfully.",
            interviewReport
        });

    } catch (error) {
        console.error("FULL ERROR DETAILS:", error);
        res.status(500).json({ message: error.message });
    }
}

/**
 * @description Controller to get all interview reports.
 */
async function getAllInterviewReportsController(req, res) {
    try {
        const interviewReports = await interviewReportModel.find({ user: req.user.id })
            .sort({ createdAt: -1 }); // No .select() here means it sends ALL data

        res.status(200).json({
            message: "Interview reports fetched successfully.",
            interviewReports
        });

    } catch (error) {
        console.error("FULL ERROR DETAILS:", error);
        res.status(500).json({ message: error.message });
    }
}

/**
 * @description Controller to generate resume PDF.
 */
async function generateResumePdfController(req, res) {
    try {
        const { interviewReportId } = req.params;
        const interviewReport = await interviewReportModel.findById(interviewReportId);

        if (!interviewReport) {
            return res.status(404).json({ message: "Interview report not found." });
        }

        const { resume, jobDescription, selfDescription } = interviewReport;
        const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription });

        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
        });

        res.send(pdfBuffer);

    } catch (error) {
        console.error("Resume PDF generation failed:", {
            status: error?.status || error?.response?.status,
            message: error?.message,
            stack: error?.stack,
        });
        const providerStatus = error?.status || error?.response?.status;
        const status = [429, 500, 502, 503, 504].includes(providerStatus) ? 503 : 500;
        const message = status === 503
            ? "AI service is busy right now. Please try again in a moment."
            : "Could not create the resume PDF.";
        res.status(status).json({ message, detail: error?.message });
    }
}

module.exports = { 
    generateInterViewReportController, 
    getInterviewReportByIdController, 
    getAllInterviewReportsController, 
    generateResumePdfController 
};














//###

// const pdfParse = require("pdf-parse");
// const { generateInterviewReport, generateResumePdf } = require("../services/ai.service");
// const interviewReportModel = require("../models/interviewReport.model");

// /**
//  * @description Controller to generate interview report
//  */
// async function generateInterViewReportController(req, res) {
//     try {
//         let resumeText = "";

//         // Standard way to use pdf-parse
//         if (req.file && req.file.buffer) {
//             // This is the standard, official way to use this library
//             const data = await pdfParse(req.file.buffer);
//             resumeText = data.text;
//         }

//         const { selfDescription, jobDescription } = req.body;

//         const interViewReportByAi = await generateInterviewReport({
//             resume: resumeText,
//             selfDescription,
//             jobDescription
//         });

//         const interviewReport = await interviewReportModel.create({
//             user: req.user.id,
//             resume: resumeText,
//             selfDescription,
//             jobDescription,
//             ...interViewReportByAi,
//             title: interViewReportByAi.title || "Custom Interview Plan"
//         });

//         res.status(201).json({
//             message: "Interview report generated successfully.",
//             interviewReport
//         });

//     } catch (error) {
//         console.error("FULL ERROR DETAILS:", error);
//         res.status(500).json({ message: error.message }); 
//     }
// }

// /**
//  * @description Controller to get interview report by interviewId.
//  */
// async function getInterviewReportByIdController(req, res) {
//     const { interviewId } = req.params;
//     const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id });

//     if (!interviewReport) {
//         return res.status(404).json({ message: "Interview report not found." });
//     }

//     res.status(200).json({
//         message: "Interview report fetched successfully.",
//         interviewReport
//     });
// }

// /** * @description Controller to get all interview reports.
//  */
// // USE THIS NEW CODE:
// async function getAllInterviewReportsController(req, res) {
//     const interviewReports = await interviewReportModel.find({ user: req.user.id })
//         .sort({ createdAt: -1 }); // No .select() here means it sends ALL data

//     res.status(200).json({
//         message: "Interview reports fetched successfully.",
//         interviewReports
//     });
// }

// /**
//  * @description Controller to generate resume PDF.
//  */
// async function generateResumePdfController(req, res) {
//     const { interviewReportId } = req.params;
//     const interviewReport = await interviewReportModel.findById(interviewReportId);

//     if (!interviewReport) {
//         return res.status(404).json({ message: "Interview report not found." });
//     }

//     const { resume, jobDescription, selfDescription } = interviewReport;
//     const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription });

//     res.set({
//         "Content-Type": "application/pdf",
//         "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
//     });

//     res.send(pdfBuffer);
// }

// module.exports = { 
//     generateInterViewReportController, 
//     getInterviewReportByIdController, 
//     getAllInterviewReportsController, 
//     generateResumePdfController 
// };
