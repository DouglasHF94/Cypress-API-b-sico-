
import { faker } from '@faker-js/faker';

export const createUser = (overrides = {}) => {
    return {
        username: faker.internet.username(),
        email: faker.internet.email(),
        password: faker.internet.password(),
        ...overrides
    }
}