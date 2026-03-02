const express = require('express');
const router = express.Router();
const Joi = require('joi');
const validateRequest = require('_middleware/validate-request');
const classroomService = require('./classroom.service');

// Routes
router.get('/', getAll);
router.get('/:id', getById);
router.post('/', createSchema, create);
router.put('/:id', updateSchema, update);
router.delete('/:id', _delete);

module.exports = router;

function getAll(req, res, next) {
    classroomService.getAll()
        .then(classrooms => res.json(classrooms))
        .catch(next);
}

function getById(req, res, next) {
    classroomService.getById(req.params.id)
        .then(classroom => res.json(classroom))
        .catch(next);
}

function create(req, res, next) {
    classroomService.create(req.body)
        .then(() => res.json({ message: 'Classroom created' }))
        .catch(next);
}

function update(req, res, next) {
    classroomService.update(req.params.id, req.body)
        .then(() => res.json({ message: 'Classroom updated' }))
        .catch(next);
}

function _delete(req, res, next) {
    classroomService.delete(req.params.id)
        .then(() => res.json({ message: 'Classroom deleted' }))
        .catch(next);
}

function createSchema(req, res, next) {
    const schema = Joi.object({
        name: Joi.string().required(),
        roomNumber: Joi.string().required(),
        description: Joi.string().allow('', null),
        hasProjector: Joi.boolean(),
        classType: Joi.string().valid('Regular', 'Lab', 'Art', 'Computer') // Enum validation
    });
    validateRequest(req, next, schema);
}

function updateSchema(req, res, next) {
    const schema = Joi.object({
        name: Joi.string().empty(''),
        roomNumber: Joi.string().empty(''),
        description: Joi.string().allow('', null),
        hasProjector: Joi.boolean().optional(),
        classType: Joi.string().valid('Regular', 'Lab', 'Art', 'Computer').optional()
    });
    validateRequest(req, next, schema);
}