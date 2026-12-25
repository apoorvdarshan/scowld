import assert from 'node:assert/strict';
import test from 'node:test';
import {COMPLIMENT, RULES, Sentences, meaning} from '../src/words.js';

const says = {
  laugh: ['Haha, that was so funny!', 'Jajaja, qué gracioso.', 'あはは、面白いね。', 'ㅋㅋ 진짜 웃겨', '哈哈，你太逗了。', 'Ха-ха, хахаха!'],
  hello: ['Hi there! How are you?', 'Hey, you made it.', '¡Hola! ¿Cómo estás?', 'Bonjour toi !', 'こんにちは！元気？', '안녕하세요!', '你好呀！', 'नमस्ते! कैसे हो?', 'Привет! Как дела?', 'Xin chào bạn!', 'مرحبا! كيف حالك؟', 'สวัสดีค่ะ', 'Hai! Apa kabar?'],
  bye: ['Okay, see you later!', 'Hasta luego.', 'Hej då!', '再见啦。', 'またね！', 'До свидания!'],
  night: ['Good night, sleep well.', 'Gute Nacht!', 'おやすみなさい。', '晚安。', 'Buonanotte!'],
  love: ['I missed you so much today.', 'Te quiero mucho.', 'Ich hab dich lieb.', '大好きだよ。', '사랑해!', 'Я люблю тебя.'],
  thanks: ['Thank you so much!', 'Muchas gracias.', 'ありがとう！', 'Dziękuję bardzo.', 'Cảm ơn bạn nhé.'],
  sorry: ["I'm so sorry about that.", 'Lo siento mucho.', 'ごめんね。', 'Es tut mir leid.', '对不起。'],
  sad: ['That sounds really tough.', 'Eso es muy triste.', 'それは悲しいね。', '정말 힘들었겠다.', 'Мне так грустно.'],
  comfort: ["Don't worry, I'm here.", 'Ne t’inquiète pas.'.replace('’', "'"), '没关系的。', 'Jangan khawatir ya.', 'Keine Sorge.'],
  courage: ["You've got this!", '¡Tú puedes!', '頑張って！', '화이팅!', '加油！', 'Dasz radę!'],
  great: ['Congratulations, that is huge news!', 'I love pizza.', '¡Increíble!', 'すごいね！', '太棒了！', 'Super!', 'Tuyệt vời!'],
  wow: ['Whoa, you did that alone?', 'Really? Tell me more.', '¿En serio?', 'えっ、そうなの？', '真的吗？'],
  think: ['Hmm, let me think about it.', 'うーん、どうだろう。', 'Voyons voir.', 'Lass mich mal überlegen.'],
  idea: ['Guess what happened.', '¿Sabes qué?', 'What if we watched it together?', '你知道吗？', 'А что если попробовать?'],
  unsure: ["I don't know, honestly.", 'No lo sé.', 'わからないな。', '모르겠어.', 'Hindi ko alam.'],
  shy: ["You're so sweet!", 'Aww, stop.', '照れるなあ。', '부끄러워.'],
  sleepy: ["I'm so tired today.", '眠いなあ。', 'Estoy cansada.', 'Ich bin müde.'],
  jealous: ['Hmph, not fair!', 'ずるい！', 'Estoy celosa.'],
  secret: ["It's our little secret.", '内緒だよ。', 'Entre nous, je sais.'],
  careful: ["Don't forget to drink water.", '気をつけてね。', 'No olvides comer.'],
  music: ['Do you want to hear a song?', '노래 불러 줄까?', 'Vamos a bailar.'],
  yes: ['Of course, tell me.', 'Sí, claro.', 'もちろんだよ。', 'Ja, genau.', 'Да, конечно.'],
  no: ['Nope, not today.', 'Nein, heute nicht.', 'いいえ、違います。'],
  kidding: ["I'm just kidding.", '開玩笑的啦。', '冗談だよ。'],
};

test('understands feelings in many languages', () => {
  for (const [name, sentences] of Object.entries(says)) {
    for (const sentence of sentences) assert.equal(meaning(sentence), name, sentence);
  }
});

test('ordinary sentences mean nothing special', () => {
  for (const sentence of [
    'The train leaves at nine from platform two.', 'Sono andata al mercato con mia sorella.', "Il est dans la cuisine.", 'Saya makan nasi goreng tadi pagi.',
    'Hai ragione, il film dura due ore.', 'Nossa cidade tem muitos parques.', 'He lied about the time.', 'Es gibt heute Suppe.', '电影八点开始。',
  ]) assert.equal(meaning(sentence), undefined, sentence);
});

test('every rule has a name of its own', () => {
  assert.equal(new Set(RULES.map(({name}) => name)).size, RULES.length);
});

test('notices compliments', () => {
  for (const sentence of [
    'You are so cute', "You're the best!", 'I love your voice', 'Eres muy guapa', 'Tu es trop gentille', 'Du bist echt süß', 'Sei bellissima', 'Você é tão fofa', 'Ты такая красивая', 'Ти дуже мила',
    'かわいいね', '너 예뻐', '你真可爱', 'Çok tatlısın', 'Jesteś urocza', 'Kamu cantik banget', 'Ang ganda mo', 'Bạn dễ thương quá', 'Je bent lief', 'Du är så söt', 'คุณน่ารัก', 'तुम बहुत प्यारी हो', 'أنت جميلة',
  ]) assert.match(sentence, COMPLIMENT.pattern);
  for (const sentence of ['What time is it in Tokyo?', "It's pretty late already.", 'Schön, dich zu sehen.', 'It was a nice day.', 'Hace una noche bonita.']) assert.doesNotMatch(sentence, COMPLIMENT.pattern);
});

test('cuts streamed text into sentences with times', () => {
  const sentences = new Sentences();
  assert.deepEqual(sentences.add('Hel', 1), []);
  const [hello] = sentences.add('lo! How are', 1.2);
  assert.deepEqual([hello.text, hello.at, hello.loud, hello.question], ['Hello!', 1, true, false]);
  assert.equal(sentences.open.text, 'How are');
  const [how] = sentences.add(' you?', 2);
  assert.equal(how.text, 'How are you?');
  assert.equal(how.question, true);
  assert.ok(how.at > 1.2 && how.at < 2.2, `${how.at}`);
  assert.equal(sentences.open, null);
});

test('two sentences in one piece start one after the other', () => {
  const [first, second] = new Sentences().add('That is great. そうだね。', 5);
  assert.equal(first.at, 5);
  assert.ok(second.at > 5.5);
});
