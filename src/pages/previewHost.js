// Offline examples for comparing the interfaces before the live host is connected.
// Only answer recognized questions. Never turn an unknown question into a guessed fact.
const examples = {
  3: {
    questions: [
      ['Did they all die at the same time?', 'Yes'],
      ['Did they starve?', 'No'],
      ['Was it an accident?', 'Yes'],
      ['Was the cabin always there?', 'No'],
      ['Was the cabin a building?', 'No'],
      ['Did they run out of oxygen?', 'No'],
      ['Did they die from the cold?', 'No'],
      ['Were they murdered?', 'No'],
      ['Was it a plane?', 'Yes'],
      ['Was the cabin part of a vehicle?', 'Yes'],
      ['Was it a plane crash?', 'Yes'],
      ['Did they die on impact?', 'Yes'],
      ['Was the weather bad?', 'Maybe'],
      ['Does the exact number of people matter?', 'Irrelevant'],
    ],
    solution: [/\b(airplane|aeroplane|aircraft|plane|airliner|jet)\b/, /crash|collid|impact|hit the mountain/],
  },
  31: {
    questions: [
      ['Was he in danger?', 'No'], ['Is the mask protective?', 'Yes'],
      ['Was he playing a sport?', 'Yes'], ['Was it his house?', 'No'],
      ['Was he playing baseball?', 'Yes'],
    ],
    solution: [/baseball|home plate|runner/, /catcher/],
  },
  32: {
    questions: [
      ['Was he driving?', 'No'], ['Did he have a choice?', 'No'],
      ['Was it a real car?', 'No'], ['Was he playing a game?', 'Yes'],
    ],
    solution: [/monopoly/, /rent|property|hotel/],
  },
  24: {
    questions: [
      ['Was a shot fired?', 'No'], ['Did he get his drink?', 'No'],
      ['Was he thirsty?', 'No'], ['Was the bartender helping him?', 'Yes'],
    ],
    solution: [/hiccup|hiccough/, /scare|scared|startl|fright|shock/],
  },
  33: {
    questions: [
      ['Was it an accident?', 'Yes'], ['Was he attacked?', 'No'],
      ['Was he on a call?', 'Yes'], ['Was the glass part of a window?', 'Yes'],
    ],
    solution: [/phone booth|telephone booth|phone box/, /fish|catch/, /gestur|size|big|spread/],
  },
  1: {
    questions: [
      ['Was the dust poisonous?', 'No'], ['Was he alone when he died?', 'Irrelevant'],
      ['Could he see?', 'No'], ['Was it sawdust?', 'Yes'],
    ],
    solution: [/cane|stick/, /grew|grown|taller|height/, /work|job|circus|living/, /own life|suicide|killed himself/],
  },
  2: {
    questions: [
      ['Did he taste the soup?', 'Yes'], ['Was the soup poisoned?', 'No'],
      ['Was he murdered?', 'No'], ['Had he eaten it before?', 'Rephrase'],
    ],
    solution: [/human|cannibal|shipmate|people/, /soup|pelican/, /own life|suicide|killed himself/],
  },
};

function normalize(text) {
  return text.toLowerCase().replace(/[?.!,]/g, '').trim().replace(/\s+/g, ' ');
}

export function starter(id) {
  return examples[id]?.questions[0][0] || 'Was it an accident?';
}

export function previewReply(puzzle, mode, text) {
  const example = examples[puzzle.id];
  const input = normalize(text);
  if (mode === 'solve') {
    const exact = input === normalize(puzzle.answer);
    const match = example?.solution.every(pattern => pattern.test(input)) &&
      !/\b(no|not|never|wasn't|didn't)\b/.test(input);
    return exact || match
      ? { type: 'correct', reply: 'Solved! ' + puzzle.answer }
      : { type: 'unmatched', reply: 'No match in this preview. Try a fuller explanation or use a hint.' };
  }
  const entry = example?.questions.find(([q]) => normalize(q) === input);
  return entry
    ? { type: 'response', reply: entry[1] }
    : { type: 'unmatched', reply: 'This preview only knows a few questions. Try “' + starter(puzzle.id) + '”' };
}
