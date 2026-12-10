import { EventEmitter } from 'events'
const eventEmitter = new EventEmitter()

eventEmitter.on('noteCreated', (note) => {
    console.log(`New note created: ${note.title}`)
})

eventEmitter.on('noteUpdated', (note) => {
    console.log(`Note updated: ${note.title}`)
})

eventEmitter.on('noteDeleted', (note) => {
    console.log(`Note deleted: ${note.title}`)
})

export default eventEmitter