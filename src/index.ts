#!/usr/bin/env node

/**
 * Gallup MCP Server — 盖洛普优势识别器
 * 68道趣味题目 · 34个才干主题 · 发现你的天赋密码
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { questions } from './questions.js';
import { calculateResult } from './calculator.js';

const server = new Server(
  { name: 'gallup-mcp-server', version: '1.0.0' },
  { capabilities: { tools: {} } },
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: 'start_gallup_test',
      description: `开始盖洛普优势识别测试！一共${questions.length}道趣味题目，发现你的34项才干主题中哪些是你的天赋密码。每道题回答 1-5 分，全程无压力。`,
      inputSchema: { type: 'object', properties: {}, required: [] },
    },
    {
      name: 'answer_question',
      description: '提交当前问题的答案（1-5分），获取下一题或最终结果提示。',
      inputSchema: {
        type: 'object',
        properties: {
          session: {
            type: 'object',
            properties: {
              answers: { type: 'array', items: { type: 'object', properties: { questionId: { type: 'number' }, score: { type: 'number' } } } },
              currentQuestionIndex: { type: 'number' },
            },
            required: ['answers', 'currentQuestionIndex'],
          },
          score: { type: 'number', description: '1=完全不像我, 2=不太像我, 3=有时候像, 4=挺像我的, 5=这就是我本人！', minimum: 1, maximum: 5 },
        },
        required: ['session', 'score'],
      },
    },
    {
      name: 'get_progress',
      description: '看看你做了多少题了，还差几题就能看到你的天赋报告。',
      inputSchema: {
        type: 'object',
        properties: {
          session: { type: 'object', properties: { answers: { type: 'array' }, currentQuestionIndex: { type: 'number' } }, required: ['answers', 'currentQuestionIndex'] },
        },
        required: ['session'],
      },
    },
    {
      name: 'calculate_gallup_result',
      description: `做完所有${questions.length}题后，获取你的盖洛普天赋报告！包含你的Top 5优势才干、专属cheers和成长建议。`,
      inputSchema: {
        type: 'object',
        properties: {
          session: { type: 'object', properties: { answers: { type: 'array' }, currentQuestionIndex: { type: 'number' } }, required: ['answers', 'currentQuestionIndex'] },
        },
        required: ['session'],
      },
    },
  ],
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    if (name === 'start_gallup_test') {
      const session = { answers: [] as { questionId: number; score: number }[], currentQuestionIndex: 0 };
      return {
        content: [{ type: 'text', text: JSON.stringify({
          message: `🌟 盖洛普优势识别测试开始啦！一共 ${questions.length} 题，放松心情，发现你与生俱来的天赋密码~`,
          aboutTheTest: '每道题请根据你的第一反应打分：1=完全不像我 · 5=这就是我本人！',
          currentQuestion: { index: 1, total: questions.length, question: questions[0] },
          session,
        }, null, 2) }],
      };
    }

    if (name === 'answer_question') {
      const session = (args?.session ?? { answers: [], currentQuestionIndex: 0 }) as any;
      const score = Number(args?.score ?? 3);
      const currentQ = questions[session.currentQuestionIndex];
      const updatedSession = {
        ...session,
        answers: [...session.answers, { questionId: currentQ.id, score }],
        currentQuestionIndex: session.currentQuestionIndex + 1,
      };

      if (updatedSession.currentQuestionIndex >= questions.length) {
        return {
          content: [{ type: 'text', text: JSON.stringify({
            message: `所有 ${questions.length} 道题都答完了！太厉害了！现在只剩最后一步~`,
            completed: true,
            progress: { answered: updatedSession.answers.length, total: questions.length },
            session: updatedSession,
            nextStep: '快来用 calculate_gallup_result 看看你的天赋密码吧！',
          }, null, 2) }],
        };
      }

      const nextQ = questions[updatedSession.currentQuestionIndex];
      const progressPct = Math.round(updatedSession.currentQuestionIndex / questions.length * 100);
      const encouragement = progressPct < 30 ? '开局不错！你的天赋已经在冒泡了~' :
        progressPct < 60 ? '越来越有意思了！你的天赋地图正在展开，我能感觉到你的一些独特才干在闪光~' :
        progressPct < 90 ? '快做完啦！你的天赋密码已经快要破译完成了，坚持住！' :
        '最后几题了！你的专属天赋报告即将生成！';

      return {
        content: [{ type: 'text', text: JSON.stringify({
          message: encouragement,
          progress: { answered: updatedSession.answers.length, total: questions.length, percentage: Math.round(updatedSession.answers.length / questions.length * 100) },
          nextQuestion: { index: updatedSession.currentQuestionIndex + 1, total: questions.length, question: nextQ },
          session: updatedSession,
        }, null, 2) }],
      };
    }

    if (name === 'get_progress') {
      const session = (args?.session ?? { answers: [], currentQuestionIndex: 0 }) as any;
      const answered = session.answers?.length ?? 0;
      const pct = Math.round(answered / questions.length * 100);
      return {
        content: [{ type: 'text', text: JSON.stringify({
          answered, total: questions.length, percentage: pct, remaining: questions.length - answered,
          vibes: pct === 0 ? '还没开始呢，输入 start_gallup_test 来发现你的天赋吧！' :
            pct === 100 ? '所有题目都答完啦！去用 calculate_gallup_result 揭晓你的天赋报告吧~' :
            `你已经完成了 ${pct}%，加油！还剩 ${questions.length - answered} 题，你的天赋密码正在解码中~`,
        }, null, 2) }],
      };
    }

    if (name === 'calculate_gallup_result') {
      const session = (args?.session ?? { answers: [], currentQuestionIndex: 0 }) as any;
      if (!session.answers || session.answers.length < questions.length) {
        return {
          content: [{ type: 'text', text: JSON.stringify({
            error: '还没做完呢~再回答几题就可以揭晓你的天赋密码啦！',
            progress: { answered: session.answers?.length ?? 0, total: questions.length },
          }, null, 2) }], isError: true,
        };
      }
      const result = calculateResult(session.answers);
      return {
        content: [{ type: 'text', text: JSON.stringify({
          message: '🌟 你的盖洛普天赋报告已生成！',
          yourTopTalents: result.topTalents,
          scores: result.scores,
          cheers: result.cheers,
          advice: result.advice,
          finalThought: '天赋不是你比别人强的地方，而是你自然而然就能进入心流的地方。它不是武器，是你的出厂设置。谢谢你来做这个测试，愿你用好自己的天赋，也愿你被这个世界好好对待。',
        }, null, 2) }],
      };
    }

    return { content: [{ type: 'text', text: JSON.stringify({ error: '未知工具' }) }], isError: true };
  } catch (error) {
    return { content: [{ type: 'text', text: JSON.stringify({ error: error instanceof Error ? error.message : '未知错误' }) }], isError: true };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('🌟 Gallup MCP Server running on stdio');
}
main().catch((error) => { console.error('Server error:', error); process.exit(1); });