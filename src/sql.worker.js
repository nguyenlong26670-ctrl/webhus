import initSqlJs from 'sql.js'
import file from 'sql.js/dist/sql-wasm.wasm?url'

const seed = `CREATE TABLE customers(id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE orders(id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id));
INSERT INTO customers VALUES (1,'An'),(2,'Bình'),(3,'Chi');
INSERT INTO orders VALUES (11,1),(12,1),(13,2);`
const extra = "INSERT INTO customers VALUES (4,'An'); INSERT INTO orders VALUES (14,2),(15,2);"
function run(db,query) {
  if(!/^\s*select\s/i.test(query)||query.length>2000 || /;|\b(randomblob|zeroblob|printf|format|load_extension|pragma_|attach)\b/i.test(query)) throw new Error('SELECT only')
  const statement=db.prepare(query)
  const rows=[]
  try {
    while(statement.step()){
      const row=statement.get()
      if(rows.length>=50||row.length>10||JSON.stringify(row).length>1000) throw new Error('Result limit')
      rows.push(row)
    }
    return {columns:statement.getColumnNames(),rows}
  } finally { statement.free() }
}
const canonical = rows=>JSON.stringify(rows.map(r=>JSON.stringify(r)).sort())
self.onmessage=async({data:{code,solution}})=>{
  try {
    const SQL=await initSqlJs({locateFile:()=>file})
    const db=new SQL.Database()
    db.run(seed)
    const query=code.trim().replace(/;$/,'')
    const tests=[false,true].map(more=>{
      if(more) db.run(extra)
      const actual=run(db,query)
      const expected=run(db,solution)
      return {...actual,expected:expected.rows,ok:canonical(actual.rows)===canonical(expected.rows)}
    })
    db.close()
    self.postMessage({tests})
  } catch(error) { self.postMessage({error:error.message}) }
}
