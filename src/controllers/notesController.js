export  const getAllNotes =   (req , res) => {
    res.status(200).send('you fetched all notes')
}

export const getNotesDetail =  (req, res) => {
    res.status(200).send('get detail notes')
}


export const updateNotes =  ( req , res) => {
    res.status(200).send('notes updated')
}

export const postNotes = (req ,res) => {
    res.status(201).json({message: "post success"})
}


export const deleteNotes  = (req, res) => {
  res.status(200).json({ message: "data deleted successfully" });
}