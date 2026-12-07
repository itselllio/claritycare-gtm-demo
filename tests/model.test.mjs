import test from 'node:test'
import assert from 'node:assert/strict'
import { defaults, model, stages, rate } from '../src/model.ts'

test('default scenario calculates annual capacity and net value', () => {
  const result = model(defaults())
  assert.deepEqual(Object.values(result).map(Math.round), [41667, 2708333, 16667, 1083333, 833333])
})
test('zero activity and no reduction preserve costs as negative net value', () => {
  assert.equal(model(['0','25','65','100','250000']).net, -250000)
  assert.equal(model(['100','25','65','0','250000']).net, -250000)
})
test('full reduction releases all hours and matches labor cost', () => {
  assert.deepEqual(model(['60','2.5','5','100','0']), {hours:2.5,labor:12.5,released:2.5,gross:12.5,net:12.5})
})
test('invalid assumptions suppress outputs', () => {
  for (const values of [
    ['','25','65','40','55'], ['1.5','25','65','40','55'], ['100','-1','65','40','55'],
    ['100','25','65','100.1','55'], ['100','25','Infinity','40','55'], ['100','25','65','-1','55'],
    ['100','25','65','40','-55'], ['100','1e308','1e308','10','10']
  ]) assert.equal(model(values), null)
})
test('pipeline rejects invalid stages and handles zero denominators', () => {
  assert.deepEqual(stages(['20','16','5','3','1']), [20,16,5,3,1])
  assert.deepEqual(stages(['0','0','0','0','0']), [0,0,0,0,0])
  for (const values of [['20','21','5','3','1'], ['20','1.5','1','0','0'], ['20','-1','0','0','0'], ['20','','0','0','0']]) assert.equal(stages(values), null)
  assert.equal(rate(0,0), '—')
  assert.equal(rate(3,16), '18.8%')
})
