// Runs before each test file: after every test, Testing Library removes what was rendered.
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(cleanup);
