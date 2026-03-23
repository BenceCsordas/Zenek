import {describe, test, expect, vi} from "vitest"
import require from "supertest"

vi.mock("./database.js", () => ({
    con: {
        query: vi.fn()
    }  
}))
import { app } from "./app.js"
import { con } from "./database.js"

describe("Végpontok tesztjei", () => {
  test("GET /zenek", async () => {
      con.query.mockResolvedValue([])
      let res = await require(app).get("/zenek")
      expect(res.statusCode).toBe(200)
      expect(con.query).toHaveBeenCalledTimes(1)
      expect(con.query).toHaveBeenCalledWith("select * from zenek order by cim")
      con.query.mockReset()
  })
  test("POST /zene 201", async () => {
      con.query.mockResolvedValue([])
      let res = await require(app).post("/zene").send({eloado:"asd", cim:"asdasd", hossz:"1"})
      expect(res.statusCode).toBe(201)
      expect(con.query).toHaveBeenCalledTimes(1)
      expect(con.query).toHaveBeenCalledWith("insert into zenek set eloado=?, cim=?, hossz=?", ['asd', 'asdasd', '1'])
      expect(res.body).toEqual({status:"OK"})
      con.query.mockReset()
  })
  test("POST /zene 400", async () => {
      con.query.mockResolvedValue([{error:"Hiba!"}])
      let res = await require(app).post("/zene").send({eloado:"asd", cim:"asdasd"})
      expect(res.statusCode).toBe(400)
      expect(con.query).toHaveBeenCalledTimes(0)
      expect(res.body).toStrictEqual({error:"Hibás paraméter!"})
      con.query.mockReset()
  })
  test("PUT /zene 200", async () => {
      con.query.mockResolvedValue([{ affectedRows: 1 }])
      let res = await require(app).put("/zene/1").send({eloado:"asd", cim:"asdasd", hossz:"1"})
      expect(res.statusCode).toBe(200)
      expect(con.query).toHaveBeenCalledWith("update zenek set eloado=?, cim=?, hossz=? where id=?", ['asd', 'asdasd', '1', "1"])
      expect(con.query).toHaveBeenCalledTimes(1)
      expect(res.body).toStrictEqual({status:"OK"})
      con.query.mockReset()
  })
  test("PUT /zene 404", async () => {
      con.query.mockResolvedValue([{affectedRows:0 }])
      let res = await require(app).put("/zene/999").send({eloado:"asd", cim:"asdasd", hossz:"1"})
      expect(res.statusCode).toBe(404)
      expect(con.query).toHaveBeenCalledWith("update zenek set eloado=?, cim=?, hossz=? where id=?", ['asd', 'asdasd', '1', "999"])
      expect(con.query).toHaveBeenCalledTimes(1)
      expect(res.body).toStrictEqual({error:"Nincs ilyen!"})
      con.query.mockReset()
  })
  test("PUT /zene 400", async () => {
      con.query.mockResolvedValue([{affectedRows:0 }])
      let res = await require(app).put("/zene/999").send({ cim:"asdasd", hossz:"1"})
      expect(res.statusCode).toBe(400)
      expect(con.query).toHaveBeenCalledTimes(0)
      expect(res.body).toStrictEqual({error:"Hibás paraméter!"})
      con.query.mockReset()
  })

  test("DELETE /zene 200", async () => {
      con.query.mockResolvedValue([{affectedRows:1}])
      let res = await require(app).delete("/zene/1")
      expect(res.statusCode).toBe(200)
      expect(con.query).toHaveBeenCalledTimes(1)
      expect(con.query).toHaveBeenCalledWith("delete from zenek where id=?", ["1"])
      expect(res.body).toStrictEqual({status:"OK"})
      con.query.mockReset()
    })
    test("DELETE /zene 404", async () => {
      con.query.mockResolvedValue([{affectedRows:0}])
      let res = await require(app).delete("/zene/999")
      expect(res.statusCode).toBe(404)
      expect(con.query).toHaveBeenCalledTimes(1)
      expect(con.query).toHaveBeenCalledWith("delete from zenek where id=?", ["999"])
      expect(res.body).toStrictEqual({error:"Nincs ilyen!"})
      con.query.mockReset()
    })
})