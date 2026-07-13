import { Answer, TestResult } from './types.js';

interface TalentProfile {
  name: string;
  emoji: string;
  description: string;
}

const talentProfiles: Record<string, TalentProfile> = {
  achiever: {
    name: '成就',
    emoji: '🏆',
    description: '你的内在引擎是一台永不熄火的永动机。你不需要外部鞭策，完成一件事本身就是最好的奖励。你享受从待办清单上划掉每一项的快感，那种「今天没有白过」的踏实感是你最重要的燃料。',
  },
  activator: {
    name: '行动',
    emoji: '🚀',
    description: '你是「从零到一」的专业选手。当别人还在分析、犹豫、开第三轮会的时候，你已经跑出去三公里了。你相信只有在行动中才能找到答案，而你的行动力常常让身边的人既惊叹又有点跟不上。',
  },
  adaptability: {
    name: '适应',
    emoji: '🌊',
    description: '你是活在当下的大师。你不跟变化对抗，你跟变化跳舞。计划被打乱对你来说不是事故，而是一个即兴发挥的机会——你甚至常常在混乱中找到比原计划更有趣的路径。',
  },
  analytical: {
    name: '分析',
    emoji: '🔍',
    description: '你的大脑自带一个数据仪表盘。在别人凭感觉做决定的时刻，你的第一反应是「有没有数据」。你不需要数据来显得聪明——你需要数据来让自己安心。真相是你最在意的东西，你愿意为了一个可靠的结论刨根问底。',
  },
  arranger: {
    name: '统筹',
    emoji: '🧩',
    description: '你有一种把变量玩弄于股掌之间的超能力。人、资源、时间、限制条件——在你眼里都是可以重新排列的积木。你不是在管理复杂，你是在享受复杂，就像一位指挥家面对一支庞大的交响乐团。',
  },
  belief: {
    name: '信仰',
    emoji: '🧭',
    description: '有些人靠分析做决定，你靠价值观做决定。你心里有一张不可动摇的道德地图，方向感极强。你不是固执——你只是清楚地知道，有些事值得你坚持，哪怕代价不菲。',
  },
  command: {
    name: '统率',
    emoji: '🦁',
    description: '你是天生的风暴中心。危急时刻，别人在等指挥，你自动进入指挥状态。你不怕强硬、不怕冲突、不怕做那个最后拍板的人——因为你知道在关键时刻，有人需要站出来，而那个人通常是你。',
  },
  communication: {
    name: '沟通',
    emoji: '📢',
    description: '你的表达自带魔法。一个枯燥的数据到你嘴里变成了一个生动的故事，一个复杂的理论被你三句话说成了日常比喻。你不是在「说话」，你是在把世界重新翻译成别人能听进去的样子。',
  },
  competition: {
    name: '竞争',
    emoji: '⚔️',
    description: '你的燃料是「比较」。不是跟别人比谁更强——虽然你也确实享受赢——而是跟自己比：上次我是这样的，这次我一定要更好。你有一种不甘人后的原始冲动，它推着你不停地突破自己。',
  },
  connectedness: {
    name: '关联',
    emoji: '🕸️',
    description: '你看到的世界不是孤立的碎片，而是一张巨大而精密的网。你相信万物相连，相信偶然即必然。这种看世界的方式让你有种深深的、近乎信仰般的平静——你不是宇宙中孤立的个体，你是这张大网的一部分。',
  },
  consistency: {
    name: '公平',
    emoji: '⚖️',
    description: '你的正义感不是后天训练的，是出厂自带的。你不需要理由就能感知不公，然后本能地想去矫正它。你希望世界是规则清晰的、一视同仁的——因为你觉得只有这样，每个人才能安心地做好自己的事。',
  },
  context: {
    name: '回顾',
    emoji: '📜',
    description: '你是团队的「历史学家」。你相信理解过去是理解现在的唯一途径。在别人急着向前走的时候，你会停下来回头看——不是怀旧，是从昨天的土壤里理解今天的花为什么会开成这样。',
  },
  deliberative: {
    name: '审慎',
    emoji: '🛡️',
    description: '你是天生的风险管理师。在你这里，每一个决定都经过了完整的风险评估流程。别人觉得你保守，但你知道自己只是在认真对待每一次选择——因为你看得见别人看不见的暗礁，而绕开暗礁不是怯懦，是智慧。',
  },
  developer: {
    name: '伯乐',
    emoji: '🌟',
    description: '你眼里每个人都有未开发的宝藏。你的快乐不是自己成功了，而是看到你帮助的人成功了。你有一种很特别的耐心——你愿意等待种子发芽，也愿意每天给一个看起来不怎么样的小芽浇水，直到它开出花来。',
  },
  discipline: {
    name: '纪律',
    emoji: '📋',
    description: '你是秩序的化身。你的世界需要结构、需要节奏、需要可预测性——不是因为刻板，而是因为你知道结构能释放自由。当一切井井有条的时候，你才有余裕去投入真正重要的事情。',
  },
  empathy: {
    name: '体谅',
    emoji: '💙',
    description: '你能听见别人没说出口的话。你的情绪雷达不是主动打开的，它全天候运作。你不需要对方描述，你就能感受到他的情绪——这有时候让你很累，但更多时候让你成为那个最能理解别人的人。',
  },
  focus: {
    name: '专注',
    emoji: '🎯',
    description: '你一旦锁定目标，整个世界就只剩下你和它。你的注意力不是容易分散的蜡烛，而是一束不会偏转的激光。在碎片化的世界里，你的专注是一种稀有的力量——你可以用一小时完成别人一整天的工作，因为你的效率没有「背景噪音」。',
  },
  futuristic: {
    name: '前瞻',
    emoji: '🔮',
    description: '你天然地活在未来。今天的细节对你来说远不如明天的图景有趣。你用对未来的想象来滋养今天的自己——而你描述的明天总是让身边的人觉得心潮澎湃，仿佛你是从未来回来给人剧透的。',
  },
  harmony: {
    name: '和谐',
    emoji: '☮️',
    description: '你不喜欢冲突，不是因为你软弱，是因为你真的觉得「吵赢了又能怎样」。你有一种本能去寻找共同点、寻找共识——在每个人都能舒服地共存的状态里，你才最放松，也最能把事情做成。',
  },
  ideation: {
    name: '理念',
    emoji: '💡',
    description: '你的大脑是永不停机的灵感泡泡机。一个想法还没落地，另一个已经冒出来了。你不是空想家——你有把看似无关的东西奇妙地连接起来的能力，这种连接常常产生真正创新的火花。',
  },
  includer: {
    name: '包容',
    emoji: '🤗',
    description: '你天生反感「圈子」。在你的理想世界里没有局外人——每个人都应该被看见、被听到、被拉进来。你不是在做好事，你是真心觉得少了谁都不完整。人群里那个安静的人最能吸引你的注意力。',
  },
  individualization: {
    name: '个别',
    emoji: '🔬',
    description: '你不把人看成标签和分类。每个人在你眼里都是一座独一无二的岛屿，有自己的地貌、气候和宝藏。你用一个人本来的样子去理解他，而不是用你期望的样子去框定他——所以和你相处的人常常觉得「你真的懂我」。',
  },
  input: {
    name: '搜集',
    emoji: '📚',
    description: '你是行走的数据库。从论文到冷知识到朋友圈小道消息，你的存货多到可以开一个小型图书馆。你不一定用得上所有东西，但搜集本身让你快乐——每条新信息都是你收藏的一枚贝壳，摆在一起看就特别有成就感。',
  },
  intellection: {
    name: '思维',
    emoji: '🧠',
    description: '你有一个比大多数人都活跃的内心世界。你享受长时间的、安静的思考——不是在解决问题，就是在探索问题。你喜欢「想清楚」的感觉，那种豁然开朗是你最满足的时刻。',
  },
  learner: {
    name: '学习',
    emoji: '📖',
    description: '你的好奇心是一台永不关机的引擎。学一个完全没用的东西对你来说也是纯粹的快乐——不是为了变现，就是想知道。你的一生就是一场永不毕业的冒险之旅，每个领域都是新大陆。',
  },
  maximizer: {
    name: '完美',
    emoji: '💎',
    description: '你无法容忍「差不多就行了」。你的眼睛自带优化滤镜——你看到的永远是「这里还能不能再好一点」。你不是在挑毛病，你是在追求卓越。你对品质的执着有时让你很累，但它也确实让你做出了让人眼前一亮的作品。',
  },
  positivity: {
    name: '积极',
    emoji: '☀️',
    description: '你不需要外界的阳光，你自己就是。你的乐观不是天真，而是一种选择——选择看到每一件事里那一点亮色。跟你在一个房间里待十分钟，别人的心情就会莫名其妙地好起来，这是一种看不见的影响力。',
  },
  relator: {
    name: '交往',
    emoji: '🤝',
    description: '你对人际关系的要求是「深」，不是「多」。你不喜欢泛泛之交，你渴望人与人之间那些真正袒露、真正信任的时刻。你愿意花大量时间了解一个人——不是表面的了解，是灵魂层面的。',
  },
  responsibility: {
    name: '责任',
    emoji: '🛡️',
    description: '你的承诺就是你的合同，不需要签字，不需要公证。一旦答应了，你就会把它像一块磐石一样扛到终点。别人觉得你有担当，你自己知道这不是天赋——这是你对自己最底线的要求。',
  },
  restorative: {
    name: '排难',
    emoji: '🔧',
    description: '你看到问题不是想绕过它，而是想跟它正面较量。你天生擅长诊断——一个系统出了毛病，你能像外科医生一样精准地定位病灶然后修复它。你不是为了完成任务，你是享受「东西从坏变好」的那个过程。',
  },
  self_assurance: {
    name: '自信',
    emoji: '🦅',
    description: '你走路自带导航，做决定无需求助外援。你的自信不是「我觉得自己很厉害」，而是「我知道我能走到终点，不管现在看起来有多远」。这种笃定有时候让旁人觉得你倔，但更多时候让旁人觉得你可靠得像一座山。',
  },
  significance: {
    name: '追求',
    emoji: '🏅',
    description: '你需要被看到，需要留下痕迹。你不是虚荣——你是需要确认「我来过，我做了值得被记住的事」。这种对认可的需求不是弱点，是你前进的引擎。你渴望重要，所以你也确实常常做到了重要的事。',
  },
  strategic: {
    name: '战略',
    emoji: '♟️',
    description: '你在混乱中自带导航。面对一团乱麻，别人在找线头，你已经在大脑里画出了整张地图——起点、终点、三条路径、每条路径的岔路口。你不是比别人聪明，你只是习惯了在走第一步之前先看清全局。',
  },
  woo: {
    name: '取悦',
    emoji: '🎉',
    description: '你是破冰之王。陌生人不是你的压力来源，是你的快乐源泉——认识一个新人就像打开一个盲盒，你不知道会开出什么来，而这正是最有趣的部分。你不是在用套路社交，你是真的享受和全新的人建立连接的那一刻。',
  },
};

// 综合描述
const overallDescriptions: Record<string, string> = {
  achiever: '你是一个以完成感为食粮的人，每一天的结束都是你盘点战果的时刻。',
  activator: '你是一个先开枪再瞄准的行动派，世界等不起，而你也从来没有让世界等你。',
  adaptability: '你跟变化是好朋友，在不确定中你不仅不慌，还能找到别人找不到的机会。',
  analytical: '你是一个用数据看世界的人，真相是你最好的朋友，而追问是你最熟练的技能。',
  arranger: '你是一个天生的指挥官，在复杂中你看到的是乐高积木——一切都可以重新组合成更好的样子。',
  belief: '你是一个由价值观驱动的人，心底的罗盘比任何地图都更可靠。',
  command: '你是那种在风暴中眼睛会亮起来的人——不是喜欢冲突，而是知道自己能带大家走出去。',
  communication: '你用语言给世界重新上色，一句普通的话到了你嘴里就有了画面、有了温度、有了让人想继续听下去的魔力。',
  competition: '你的进步不是靠咖啡驱动的，是靠「看看谁更厉害」驱动的——特别是跟昨天的自己比。',
  connectedness: '你眼里的世界是一张精密的大网，每一根丝都连着另一根，而你乐于当那个发现连接的人。',
  consistency: '你的正义感不需要理由，你的公平秤不需要校准——不公平的事在你面前亮红灯是一件完全自动的事。',
  context: '你相信昨天藏着今天的说明书，回头看不是浪费时间，是在绘制通向未来的地图。',
  deliberative: '你是团队里那个带着救生衣的人，不负责激情宣言，但负责让所有人的激情不会翻船。',
  developer: '你不是一个只管自己发光的人，你的快乐有一大半来自于看到别人因为你而发光了。',
  discipline: '你用秩序释放自由——当一切都井井有条的时候，你才能全情投入真正重要的事。',
  empathy: '你听到的远比别人说的多。你的心是一台高精度情绪接收器，而你的温柔就是它发出的信号。',
  focus: '你的注意力是一束激光，一旦锁定就不会偏转，别人被干扰吞噬的时间你全用来凿穿目标。',
  futuristic: '你活在未来，不是逃避现在，而是觉得明天的画面比今天的更有趣——而你画的明天常常成真。',
  harmony: '你不是和事佬，你是真正觉得和谐比对抗能产出更好的结果——而事实证明你通常是对的。',
  ideation: '你的大脑像一场永不落幕的烟花秀，一个念头的火花还没落地，下一个已经炸开了。',
  includer: '你看不惯有人被留在外面，不是出于好意，是真的发自内心地觉得——没拉进来就不完整。',
  individualization: '你对每个独一无二的人都有天然的好奇心，标签对你来说太粗糙了，你想要看到每个人独特的光谱。',
  input: '你是一个快乐的囤积者——囤的不是实物，是知识、信息、灵感和每一个让你「哇塞」的瞬间。',
  intellection: '你的内心世界丰富到可以自给自足——思考对你来说不是工作，是娱乐。',
  learner: '你的一生就是一个大写的「学」字，不是为了成为专家，就是为了享受「原来如此」的那一刻。',
  maximizer: '你对「好」过敏，你要的是「最好」。挑剔不是你的缺点，是你做出好东西的唯一方式。',
  positivity: '你的乐观不是滤镜，是燃料——你把积极当燃料加入每一件事，然后事情就真的变好了。',
  relator: '你不需要很多朋友，但你需要真正的、能赤裸相对的朋友——那种可以沉默坐在一起也很安心的关系。',
  responsibility: '你的诺言是刻在石头上的。你的可靠不是人设，是你对自己最基础的操作系统要求。',
  restorative: '你见了问题眼睛会亮，因为你最擅长的就是把坏了的东西修好——修到比新的还好。',
  self_assurance: '你有一张内心的地图，路怎么走你不需要问别人。你的笃定是在暴风雨里也不晃的锚。',
  significance: '你希望自己留下印记，这不是虚荣，这是你在燃烧自己作为一个独一无二存在的证据。',
  strategic: '在别人看到一团乱麻的地方，你看到的是路线图。你的战略性思维是那种「你一说大家就都懂了」的恍然大悟。',
  woo: '你对陌生人没有防御机制，你只有好奇心。认识新人让你充电，而不是耗电——这本身就是一种很难得的天赋。',
};

export function calculateResult(answers: Answer[]): TestResult {
  const themes = Object.keys(talentProfiles);
  const scores: Record<string, number> = Object.fromEntries(themes.map(t => [t, 0]));

  // questionId 1-2=achiever, 3-4=activator, ..., 67-68=woo
  for (const a of answers) {
    const idx = a.questionId - 1;
    const themeIdx = Math.floor(idx / 2);
    const theme = themes[themeIdx];
    if (theme) scores[theme] += a.score;
  }

  const maxPossible = 2 * 5; // 2题 × 5分 = 10
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const top5 = sorted.slice(0, 5);

  const topTalents = top5.map(([theme, score]) => ({
    theme,
    name: talentProfiles[theme].name,
    score: Math.round(score / maxPossible * 100),
    description: talentProfiles[theme].description,
  }));

  // 生成综合描述
  const topThemeKeys = top5.map(([k]) => k);
  const primaryDesc = overallDescriptions[topThemeKeys[0]] || '你是一个独特而有力量的人。';
  const secondaryDesc = overallDescriptions[topThemeKeys[1]] || '你的辅助才干让你的主要优势更加立体。';

  const description = `你的核心天赋是${talentProfiles[topThemeKeys[0]].name}。${primaryDesc}同时，你还有${talentProfiles[topThemeKeys[1]].name}的底色——${secondaryDesc}`;

  const cheers = `你知道吗？盖洛普研究了超过两千万人，发现了一个秘密——最成功的人不是那些什么都好的人，而是那些把自己的优势用到了极限的人。你的Top 5优势才干不是一份成绩单，是一份「使用说明书」：告诉你用什么样的方式去工作、去相处、去成长，是在顺应自然而不是对抗自然。${talentProfiles[topThemeKeys[0]].name}的你，${primaryDesc}这不是巧合，这是你出厂就刻在骨头里的天赋密码。别浪费它——这个世界需要你的出厂配置。`;

  const advice = `1. 把你的Top 5当成你的「操作系统」——让它们决定你做什么、和谁合作、怎么成长。\n2. 不要花太多时间补短板。短板补到及格线就够了，剩下的精力全部投入在你最强的两三项才干上。\n3. 找一个需要你核心才干的环境——${talentProfiles[topThemeKeys[0]].name}的力量在合适的环境里会指数级放大。\n4. 注意你的才干组合——${talentProfiles[topThemeKeys[0]].name}和${talentProfiles[topThemeKeys[1]].name}放在一起会产生独特的化学反应，试着在工作和生活中刻意搭配使用它们。`;

  return {
    type: topThemeKeys[0],
    typeName: talentProfiles[topThemeKeys[0]].name,
    emoji: talentProfiles[topThemeKeys[0]].emoji,
    scores: Object.fromEntries(sorted.map(([k, v]) => [k, Math.round(v / maxPossible * 100)])),
    topTalents,
    description,
    cheers,
    advice,
  };
}