import test from 'node:test'
import assert from 'node:assert/strict'
import {questions} from '../src/questions.js'
import {lessons,lessonsFor} from '../src/lessons.js'
import {sources} from '../src/sources.js'
import {subjects} from '../src/catalog.js'

test('Each subject has two lessons, each with references and bilingual assessment',()=>{
  for(const s of subjects) assert.equal(lessonsFor(s.id).length,2)
  for(const [id,l] of Object.entries(lessons)) {
    const qs=questions.filter(q=>q.lesson===id)
    assert.equal(qs.length,4)
    assert.ok(lessons[l.related])
    assert.equal(sources[id].length,2)
    const copy=[l.title,l.meaning,l.hook,l.intuition,l.rule,l.trap,...l.steps]
    for(const q of qs){
      assert.ok(q.choices[q.answer])
      assert.equal(new Set(q.choices).size,3)
      copy.push(q.prompt,q.reason,...q.choices)
    }
    for(const line of copy){
      const parts=line.split('¦')
      assert.equal(parts.length,2)
      assert.ok(parts.every(x=>x && x!=='undefined'))
    }
  }
})
