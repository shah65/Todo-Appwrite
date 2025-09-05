import {Client,Account,Databases} from 'appwrite'

const client = new Client()
client.setEndpoint('https://nyc.cloud.appwrite.io/v1')
.setProject('68b512bc0033b6b4caf7')

export const account = new Account(client)

export const database = new Databases(client,'68b512f500182a22c48b')