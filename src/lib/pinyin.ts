import { convertToPinyin as pinyin } from 'tiny-pinyin';

export type PinyinMode = 'symbol' | 'num';

const TONE_MAP: Record<string, string> = {
  a: 'āáǎàa',
  e: 'ēéěèe',
  i: 'īíǐìi',
  o: 'ōóǒòo',
  u: 'ūúǔùu',
  ü: 'ǖǗǘǜü',
  v: 'ǖǗǘǜü',
};

const POLYPHONE: Record<string, string> = {
  了: 'le5', 着: 'zhe5', 过: 'guo5', 的: 'de5', 们: 'men5', 吗: 'ma5',
  呢: 'ne5', 吧: 'ba5', 啊: 'a5', 哦: 'o5', 嗯: 'ng5', 哈: 'ha5',
  不: 'bu4', 一: 'yi1', 是: 'shi4', 在: 'zai4', 有: 'you3', 我: 'wo3',
  你: 'ni3', 他: 'ta1', 她: 'ta1', 它: 'ta1', 这: 'zhe4', 那: 'na4',
  哪: 'na3', 谁: 'shui2', 什: 'shen2', 么: 'me5', 怎: 'zen3',
  多: 'duo1', 少: 'shao3', 大: 'da4', 小: 'xiao3', 好: 'hao3', 坏: 'huai4',
  长: 'chang2', 短: 'duan3', 高: 'gao1', 矮: 'ai3', 新: 'xin1', 旧: 'jiu4',
  早: 'zao3', 晚: 'wan3', 快: 'kuai4', 慢: 'man4', 热: 're4', 冷: 'leng3',
  干: 'gan1', 湿: 'shi1', 软: 'ruan3', 硬: 'ying4',
  贵: 'gui4', 远: 'yuan3', 近: 'jin4', 重: 'zhong4', 轻: 'qing1',
  满: 'man3', 空: 'kong1', 饱: 'bao3', 饿: 'e4', 醒: 'xing3',
  忙: 'mang2', 闲: 'xian2', 累: 'lei4', 困: 'kun4', 错: 'cuo4', 对: 'dui4',
  难: 'nan2', 易: 'yi4', 紧: 'jin3', 松: 'song1', 急: 'ji2',
  黑: 'hei1', 白: 'bai2', 红: 'hong2', 黄: 'huang2', 蓝: 'lan2', 绿: 'lu4',
  紫: 'zi3', 粉: 'fen3', 灰: 'hui1', 圆: 'yuan2', 方: 'fang1',
  甜: 'tian2', 酸: 'suan1', 苦: 'ku3', 辣: 'la4', 咸: 'xian2', 香: 'xiang1',
  真: 'zhen1', 假: 'jia3', 善: 'shan4', 恶: 'e4', 智: 'zhi4', 愚: 'yu2',
  来: 'lai2', 去: 'qu4', 看: 'kan4', 听: 'ting1', 说: 'shuo1', 读: 'du2',
  写: 'xie3', 做: 'zuo4', 走: 'zou3', 跑: 'pao3', 飞: 'fei1', 吃: 'chi1',
  喝: 'he1', 睡: 'shui4', 买: 'mai3', 卖: 'mai4', 学: 'xue2', 习: 'xi2',
  工: 'gong1', 作: 'zuo4', 时: 'shi2', 间: 'jian1', 年: 'nian2', 月: 'yue4',
  日: 'ri4', 天: 'tian1', 今: 'jin1', 明: 'ming2',
  里: 'li3', 外: 'wai4', 前: 'qian2', 后: 'hou4', 中: 'zhong1',
  爸: 'ba4', 妈: 'ma1', 哥: 'ge1', 弟: 'di4', 姐: 'jie3', 妹: 'mei4',
  儿: 'er2', 子: 'zi5', 女: 'nu3', 朋: 'peng2', 友: 'you3', 老: 'lao3',
  师: 'shi1', 生: 'sheng1',
  人: 'ren2', 口: 'kou3', 手: 'shou3', 脚: 'jiao3', 眼: 'yan3', 耳: 'er3',
  鼻: 'bi2', 嘴: 'zui3', 头: 'tou2', 发: 'fa1', 牙: 'ya2', 心: 'xin1',
  国: 'guo2', 家: 'jia1', 房: 'fang2', 门: 'men2', 窗: 'chuang1',
  桌: 'zhuo1', 椅: 'yi3', 床: 'chuang2', 灯: 'deng1', 路: 'lu4', 车: 'che1',
  机: 'ji1', 船: 'chuan2', 站: 'zhan4', 街: 'jie1', 道: 'dao4',
  桥: 'qiao2', 山: 'shan1', 河: 'he2', 海: 'hai3', 湖: 'hu2', 岛: 'dao3',
  林: 'lin2', 草: 'cao3', 花: 'hua1', 树: 'shu4', 竹: 'zhu2', 田: 'tian2',
  雨: 'yu3', 雪: 'xue3', 风: 'feng1', 云: 'yun2', 雷: 'lei2', 电: 'dian4',
  火: 'huo3', 水: 'shui3', 土: 'tu3', 石: 'shi2', 木: 'mu4', 金: 'jin1',
  钱: 'qian2', 银: 'yin2',
  二: 'er4', 三: 'san1', 四: 'si4', 五: 'wu3', 六: 'liu4', 七: 'qi1',
  八: 'ba1', 九: 'jiu3', 十: 'shi2', 百: 'bai3', 千: 'qian1', 万: 'wan4',
  亿: 'yi4', 元: 'yuan2', 块: 'kuai4', 分: 'fen1',
  半: 'ban4', 本: 'ben3', 些: 'xie1', 点: 'dian3', 件: 'jian4', 张: 'zhang1',
  只: 'zhi1', 双: 'shuang1', 种: 'zhong3', 样: 'yang4', 类: 'lei4',
  昨: 'zuo2', 左: 'zuo3', 右: 'you4', 边: 'bian1', 旁: 'pang2', 内: 'nei4',
  东: 'dong1', 南: 'nan2', 西: 'xi1', 北: 'bei3', 春: 'chun1', 夏: 'xia4',
  秋: 'qiu1', 冬: 'dong1', 午: 'wu3', 夜: 'ye4',
  衣: 'yi1', 服: 'fu2', 裤: 'ku4', 鞋: 'xie2', 帽: 'mao4',
  饭: 'fan4', 菜: 'cai4', 汤: 'tang1', 肉: 'rou4', 鱼: 'yu2', 鸡: 'ji1',
  蛋: 'dan4', 奶: 'nai3', 油: 'you2', 茶: 'cha2', 酒: 'jiu3',
  苹: 'ping2', 瓜: 'gua1', 果: 'guo3',
  病: 'bing4', 痛: 'tong4', 药: 'yao4', 医: 'yi1', 院: 'yuan4',
  球: 'qiu2', 足: 'zu2', 跳: 'tiao4',
  坐: 'zuo4', 拿: 'na2', 提: 'ti2', 举: 'ju3', 抱: 'bao4', 放: 'fang4',
  打: 'da3', 推: 'tui1', 拉: 'la1', 抬: 'tai2',
  接: 'jie1', 收: 'shou1', 送: 'song4', 找: 'zhao3', 寻: 'xun2',
  考: 'kao3', 教: 'jiao4', 校: 'xiao4', 班: 'ban1',
  书: 'shu1', 报: 'bao4', 笔: 'bi3', 纸: 'zhi3',
  画: 'hua4', 照: 'zhao4', 片: 'pian4', 音: 'yin1', 乐: 'le4',
  歌: 'ge1', 舞: 'wu3', 戏: 'xi4', 影: 'ying3', 视: 'shi4',
  记: 'ji4', 想: 'xiang3', 思: 'si1', 议: 'yi4', 论: 'lun4', 算: 'suan4',
  丽: 'li4', 漂: 'piao4', 亮: 'liang4',
  和: 'he2', 平: 'ping2', 安: 'an1', 静: 'jing4',
  笑: 'xiao4', 哭: 'ku1', 叫: 'jiao4', 喊: 'han3',
  唱: 'chang4', 玩: 'wan2',
  帮: 'bang1', 救: 'jiu4', 护: 'hu4', 爱: 'ai4', 恨: 'hen4',
  喜: 'xi3', 欢: 'huan1', 怕: 'pa4', 惊: 'jing1', 害: 'hai4',
  念: 'nian4', 忘: 'wang4',
  信: 'xin4', 息: 'xi1',
  上: 'shang4', 下: 'xia4',
};

function applyTone(syllable: string, tone: number): string {
  if (tone < 1 || tone > 4) return syllable;
  const lower = syllable.toLowerCase();
  const priority = ['a', 'o', 'e', 'i', 'u', 'ü', 'v'];
  for (const ch of priority) {
    const idx = lower.indexOf(ch);
    if (idx === -1) continue;
    const replacement = TONE_MAP[ch][tone - 1];
    return syllable.slice(0, idx) + replacement + syllable.slice(idx + 1);
  }
  return syllable;
}

function isChinese(ch: string): boolean {
  const code = ch.charCodeAt(0);
  return (code >= 0x4e00 && code <= 0x9fff) || (code >= 0x3400 && code <= 0x4dbf);
}

function toTone(syllable: string, mode: PinyinMode): string {
  if (mode === 'num') {
    const m = syllable.match(/^([a-züv]+)([1-5])$/);
    if (m) return m[1] + m[2];
  }
  return syllable;
}

function toSymbol(syllable: string): string {
  const m = syllable.match(/^([a-züv]+)([1-5])$/);
  if (!m) return syllable;
  return applyTone(m[1], Number(m[2]));
}

export function convertToPinyin(text: string, mode: PinyinMode): string {
  if (!text) return '';

  let out = '';
  for (const ch of text) {
    if (!isChinese(ch)) {
      out += ch;
      continue;
    }
    const override = POLYPHONE[ch];
    if (override) {
      out += mode === 'symbol' ? toSymbol(override) : toTone(override, mode);
    } else {
      const py = pinyin(ch);
      out += mode === 'symbol' ? py.toLowerCase() : (py.toLowerCase() + '5');
    }
  }
  return out;
}
