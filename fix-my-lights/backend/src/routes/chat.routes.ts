import express from 'express';
import { chatWithAI, getRecommendations, diagnoseIssue } from '../controllers/chat.controller';

const router = express.Router();

router.post('/ai', chatWithAI);
router.post('/recommend', getRecommendations);
router.post('/diagnose', diagnoseIssue);

export default router;
