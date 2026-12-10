import Note from '../models/Note.js'

export const createNote = async (req, res) => {
    try {
        const { title, content } = req.body

        if (!title || !content) {
            return res.status(400).json({
                message: 'Title and content are required'
            })
        }

        const note = await Note.create({
            title,
            content,
            user: req.user.id
        })

        res.status(201).json({
            message: 'Note created successfully',
            note
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export const getNotes = async (req, res) => {
    try {
        const notes = await Note.find({
            user: req.user.id
        })

        res.status(200).json({
            count: notes.length,
            notes
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export const updateNote = async (req, res) => {
    try {
        const { title, content } = req.body

        const note = await Note.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            {
                title,
                content
            },
            {
                new: true,
                runValidators: true
            }
        )

        if (!note) {
            return res.status(404).json({
                message: 'Note not found'
            })
        }

        res.status(200).json({
            message: 'Note updated successfully',
            note
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export const deleteNote = async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        })

        if (!note) {
            return res.status(404).json({
                message: 'Note not found'
            })
        }

        res.status(200).json({
            message: 'Note deleted successfully'
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
