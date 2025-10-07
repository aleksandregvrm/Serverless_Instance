export interface ExternalService {
    runService(name: string): Promise<void>
    deployService(name: string): Promise<void>
    deleteService(name: string): Promise<void>
}

export class ExternalServiceProvider implements ExternalService {
    public async deleteService(name: string): Promise<void> {
        console.log(name);

    }

    public async deployService(name: string): Promise<void> {
        console.log(name);

    }

    public async runService(name: string): Promise<void> {
        console.log(name);
    }
}