import { Cliente, Telefone, Empresa, Endereco } from "./modelo/modelo.js"

const endEmpresa = new Endereco("SP", "São Paulo", "Av. Paulista", 500)

const empTel1 = new Telefone("11", "900000001")
const empTel2 = new Telefone("11", "900000002")

const end1 = new Endereco("RJ", "Rio de Janeiro", "Rua A", 10)
const end2 = new Endereco("MG", "Belo Horizonte", "Rua B", 20)
const end3 = new Endereco("RS", "Porto Alegre", "Rua C", 30)
const end4 = new Endereco("BA", "Salvador", "Rua D", 40)
const end5 = new Endereco("PR", "Curitiba", "Rua E", 50)

const c1Tel1 = new Telefone("21", "911111111")
const c1Tel2 = new Telefone("21", "922222222")

const c2Tel1 = new Telefone("31", "933333333")
const c2Tel2 = new Telefone("31", "944444444")

const c3Tel1 = new Telefone("51", "955555555")
const c3Tel2 = new Telefone("51", "966666666")

const c4Tel1 = new Telefone("71", "977777777")
const c4Tel2 = new Telefone("71", "988888888")

const c5Tel1 = new Telefone("41", "999999999")
const c5Tel2 = new Telefone("41", "900000000")

const cliente1 = new Cliente("João Silva", "11111111111", end1)
cliente1.telefones.add(c1Tel1)
cliente1.telefones.add(c1Tel2)

const cliente2 = new Cliente("Maria Oliveira", "22222222222", end2)
cliente2.telefones.add(c2Tel1)
cliente2.telefones.add(c2Tel2)

const cliente3 = new Cliente("Carlos Souza", "33333333333", end3)
cliente3.telefones.add(c3Tel1)
cliente3.telefones.add(c3Tel2)

const cliente4 = new Cliente("Ana Lima", "44444444444", end4)
cliente4.telefones.add(c4Tel1)
cliente4.telefones.add(c4Tel2)

const cliente5 = new Cliente("Paulo Mendes", "55555555555", end5)
cliente5.telefones.add(c5Tel1)
cliente5.telefones.add(c5Tel2)

const empresa = new Empresa("Tech Solutions Ltda", "TechSol", "11223344556677", endEmpresa)
empresa.telefones.add(empTel1)
empresa.telefones.add(empTel2)

empresa.clientes.add(cliente1)
empresa.clientes.add(cliente2)
empresa.clientes.add(cliente3)
empresa.clientes.add(cliente4)
empresa.clientes.add(cliente5)

console.log(empresa.detalhe())
