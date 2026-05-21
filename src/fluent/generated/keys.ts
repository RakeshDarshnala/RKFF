import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '151f350a25a94978899c67c62b2e7fce'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '0c2a3fcee9c14d2f8cd36c39f7db0682'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: 'af989cf45b8f4525bc5352b4176ff371'
                    }
                    'lodash.snakecase@4.1.1/index.js': {
                        table: 'sys_module'
                        id: '94e71e5d75a74b158a5aece469b9f0a9'
                        deleted: true
                    }
                    'lodash.snakecase@4.1.1/package.json': {
                        table: 'sys_module'
                        id: '2baf86e7d7d849fa8aaff3e2d1a9dcd4'
                        deleted: true
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '351e92edf991492faa187f4a2b3ea23f'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: '2117f42252be4449a056adbd5600864c'
                    }
                }
            }
        }
    }
}
