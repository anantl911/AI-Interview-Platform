const Session = require("../models/Session");
const Question = require("../models/Question");

// @desc    Create a new session and linked questions
// @route   POST /api/sessions/create
// @access  Private

exports.createSession = async (req, res) => {
    try{
        const { role, experience, topicsToFocus, description, questions } = req.body;
        const userId = req.user._id; // Assuming you have a middleware setting req.user

        const session = await Session.create(
            {
                user: userId,
                role,
                experience,
                topicsToFocus,
                description
            });

        const questionDocs = await Promise.all(
            questions.map(async (q) => {
                const question = await Question.create({
                    session: session._id,
                    question: q.question,
                    answer: q.answer
                });
                return question._id;
            })
        );

        session.questions = questionDocs;
        await session.save();

        res.status(201).json({ success: true, session });

    } catch(error) {
        res.status(500).json({ success: false, message: "Server error:", errMsg: error.message });
    }
};

// @desc    Get all sessions for the logged-in user
// @route   GET /api/sessions/my-session
// @accesss Private
exports.getMySessions = async (req, res) => {
    try{
        const sessions = await Session.find({ user: req.user._id })
        .sort({createdAt: -1}).populate("questions");

        res.status(200).json(sessions);
    } catch(error) {
        res.status(500).json({ success: false, message: `Server Error: ${error.message}` });
    }
};

// @desc    Get a session by ID with populated questions
// @route   GET /api/sessions/:id
// @accesss Private
exports.getSessionById = async (req, res) => {
    try{
        const session = await Session.findById(req.params.id)
        .populate({
            path:"questions",
            options: { sort: { isPinned: -1, createdAt: 1 } },
        })
        .exec();

        if(!session) {
            return res
            .status(404)
            .json({ success: false, message: "Session not found"});
        }
        return res
        .status(200)
        .json({ success: true, session });
    } catch(error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete a sessions and its questions
// @route   DELETE /api/sessions/delete/:id
// @accesss Private
exports.deleteSession = async (req, res) => {
    try{
        const session = await Session.findById(req.params.id);
        if(!session){
            return res
            .status(404)
            .json({success: false, message: "Session not found."});
        }

        if(session.user.toString() !== req.user.id ){
            return res
            .status(401)
            .json({success: false, message: "Not authorized to delete this session"});
        } 

        await Question.deleteMany({ session: session._id });

        await session.deleteOne();

        res.status(200).json({ success: true, message: "Session deleted." });

    } catch(error) {
        res.status(500).json({ success: false, message: error.message });
    }
};