import { getLang } from './storage'

/**
 * Professional Bilingual Support
 * Tone: Calm, Professional, Encouraging
 */
const zh: Record<string, string> = {
  'app.title': 'BrainActive',
  'app.subtitle': '新加坡小学三年级高能力思维训练',
  'app.description': '专为提升逻辑、图形、空间与语言推理能力设计的每日思维练习。每天坚持练，思维更敏捷！',
  'app.status.0': '今日尚未练习！开始今天的思维挑战吧',
  'app.status.low': '已连续打卡 {s} 天，思维能力稳步提升',
  'app.status.mid': '已连续打卡 {s} 天，推理反应更敏捷',
  'app.status.high': '已连续打卡 {s} 天，巅峰思考状态！',

  'button.invite': '分享给亲友',
  'invite.text': '我正在用 BrainActive 每天锻炼逻辑、图形与推理能力，推荐你也来试试！',
  'app.unlimited': '无限练习已开启',
  'app.unlock_desc': '观看一段短视频，解锁 1 轮额外练习',
  'app.locked': '高级功能锁定中',
  'app.unlocked': '全部功能已开启',
  'app.expires_in': '{h}小时{m}分 后到期',
  'button.watch_to_unlock': '看视频解锁额外练习',
  'button.watch_again': '再次观看',
  
  'difficulty.easy': '探索模式（基础起步）',
  'difficulty.normal': '思考模式（日常进阶）',
  'difficulty.pro': '大师模式（高难挑战）',
  
  'panel.title': '选择训练模式',
  'mode.done': '今日已完成',
  'mode.limit': '今日次数已达上限',
  
  'button.start': '开始练习',
  'button.share': '分享给亲友',
  'cta.ad': '解锁更多练习',
  
  'task.title': '思维训练',
  'task.loading': '正在准备练习内容...',
  'task.got_it': '我记住了！开始答题',
  'task.back': '返回再看一眼',
  'task.exit': '退出练习',
  'task.exit_confirm': '确认退出？',
  'task.exit_msg': '当前的进度将不会被保存。',
  'task.order_them': '请按刚才出现的顺序选择',
  'task.pick_them': '请选出刚才出现的内容',
  'task.remember_names': '请专注并记住以下姓名',
  'task.remember_cities': '请专注并记住以下城市',
  'task.remember_numbers': '请记住这些数字',
  'task.remember_numbers_calc': '请记住这些数字，稍后需进行计算',
  'task.remember_colorshapes': '请记住这些颜色和形状',
  'task.remember_sentences': '请仔细阅读并记住以下句子',
  
  'task.remember_names_seq': '请按顺序记住以下姓名',
  'task.remember_cities_seq': '请按顺序记住以下城市',
  'task.remember_colorshapes_seq': '请按顺序记住颜色和形状',
  'task.remember_sentences_seq': '请按顺序记住以下句子',
  
  'task.step_memorize': '第一步：仔细观察并记忆',
  'task.step_answer': '第二步：凭记忆准确选择',
  
  'result.title': '练习报告',
  'result.score': '本次得分',
  'result.time': '答题用时',
  'result.eval.low': '表现稳健！每天坚持练习，进步更快。',
  'result.eval.mid': '思维活跃！观察力与反应力都很出色！',
  'result.eval.high': '表现太棒了！逻辑与记忆状态极佳！',
  'button.home': '返回首页',
  
  'tip.prefix': '💡 思维小贴士：',
  'footer.feedback': '意见反馈: pslehero@gmail.com',
  'common.days': '天',
  'common.streak': '连续天数'
};

const en: Record<string, string> = {
  'app.title': 'BrainActive',
  'app.subtitle': 'Singapore P3 High Ability Thinking Skills',
  'app.description': 'Daily thinking practice crafted to build logic, pattern, spatial, and verbal reasoning skills. Stay sharp every day!',
  'app.status.0': 'Not practised today yet! Start your daily thinking round.',
  'app.status.low': '{s} day streak. Reasoning skills are growing steadily.',
  'app.status.mid': '{s} day streak. Sharp focus and steady progress!',
  'app.status.high': '{s} day streak. Peak thinking momentum!',

  'button.invite': 'Share with Friends & Family',
  'invite.text': 'I am using BrainActive daily to sharpen logic, patterns, and reasoning. Give it a try!',
  'app.unlimited': 'Unlimited Access Active',
  'app.unlock_desc': 'Watch a short video to unlock 1 extra practice round',
  'app.locked': 'Features Locked',
  'app.unlocked': 'Full Access Active',
  'app.expires_in': 'Expires in {h}h {m}m',
  'button.watch_to_unlock': 'Watch Video for Extra Round',
  'button.watch_again': 'Watch Again',
  
  'difficulty.easy': 'Explore Mode (Foundations)',
  'difficulty.normal': 'Think Mode (Daily Practice)',
  'difficulty.pro': 'Master Mode (High Challenge)',
  
  'panel.title': 'Select Practice Mode',
  'mode.done': 'Done for today',
  'mode.limit': 'Daily limit reached',
  
  'button.start': 'Start Practice',
  'button.share': 'Share with Friends & Family',
  'cta.ad': 'Unlock Extra Practice',
  
  'task.title': 'Thinking Practice',
  'task.loading': 'Preparing session...',
  'task.got_it': 'Got It! Start Task',
  'task.back': 'Back to Review',
  'task.exit': 'Exit Practice',
  'task.exit_confirm': 'Exit practice?',
  'task.exit_msg': 'Your current progress will not be saved.',
  'task.order_them': 'Select in the order they appeared',
  'task.pick_them': 'Select the items shown earlier',
  'task.remember_names': 'Focus and memorize these names',
  'task.remember_cities': 'Focus and memorize these cities',
  'task.remember_numbers': 'Memorize the following numbers',
  'task.remember_numbers_calc': 'Memorize these numbers for calculation',
  'task.remember_colorshapes': 'Memorize these colors and shapes',
  'task.remember_sentences': 'Carefully read and memorize these sentences',

  'task.remember_names_seq': 'Memorize these names in order',
  'task.remember_cities_seq': 'Memorize these cities in order',
  'task.remember_colorshapes_seq': 'Memorize colors and shapes in order',
  'task.remember_sentences_seq': 'Memorize these sentences in order',
  
  'task.step_memorize': 'Step 1: Memorize Carefully',
  'task.step_answer': 'Step 2: Choose from Memory',

  'result.title': 'Practice Summary',
  'result.score': 'Session Score',
  'result.time': 'Time',
  'result.eval.low': 'Steady progress! Daily practice builds stronger thinking habits.',
  'result.eval.mid': 'Great focus! Excellent memory and reasoning speed!',
  'result.eval.high': 'Outstanding work! Your thinking skills are razor sharp!',
  'button.home': 'Back to Home',

  'tip.prefix': '💡 Thinking Tip: ',
  'footer.feedback': 'Feedback: pslehero@gmail.com',
  'common.days': 'Days',
  'common.streak': 'Day Streak'
};

export const t = (key: string, params?: Record<string, string | number>): string => {
  const lang = getLang() || 'en';
  const dict = lang === 'zh' ? zh : en;
  let val = dict[key] || key;
  if (params) {
    Object.keys(params).forEach(k => {
      val = val.replace(`{${k}}`, String(params[k]));
    });
  }
  return val;
};
