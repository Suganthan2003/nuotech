import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

describe('SMARToi Project Integrity & Standards', () => {
  it('enforces 10-digit numeric phone sanitization on all forms', () => {
    const sanitizePhone = (val) => val.replace(/\D/g, '').slice(0, 10);
    assert.equal(sanitizePhone('abc95850-76764xyz'), '9585076764');
    assert.equal(sanitizePhone('+91 9585076764123'), '9195850767');
    assert.equal(sanitizePhone('!@#$%^&*()'), '');

    for (const file of [
      'src/components/modals/CalculatorModal/CalculatorModal.tsx',
      'src/components/sections/Contact/ContactSection.tsx',
      'src/components/sections/Career/CareerSection.tsx',
      'src/pages/Career/CareerPage.tsx',
    ]) {
      const content = read(file);
      assert.match(content, /maxLength=\{10\}/, `${file} should enforce maxLength={10}`);
      assert.match(content, /replace\(\/\\D\/g,\s*''\)\.slice\(0,\s*10\)/, `${file} should strip non-digits`);
    }
  });

  it('keeps email optional on Contact forms and connects Google Apps Script backend', () => {
    const contactSection = read('src/components/sections/Contact/ContactSection.tsx');
    const calcModal = read('src/components/modals/CalculatorModal/CalculatorModal.tsx');
    const formService = read('src/services/formService.ts');

    assert.match(contactSection, /Optional/i);
    assert.match(calcModal, /Optional/i);
    assert.match(formService, /https:\/\/script\.google\.com\/macros\/s\/.+\/exec/);
  });

  it('includes all 31 Terms & Conditions sections without leftover header intro text', () => {
    const terms = read('src/components/modals/TermsModal/TermsModal.tsx');
    for (let i = 1; i <= 31; i += 1) {
      assert.match(terms, new RegExp(`id:\\s*'sec-${i}'`), `Missing section ${i}`);
    }
    assert.doesNotMatch(terms, /Effective Date: 5 November 2026/, 'Effective Date should remain removed');
    assert.doesNotMatch(terms, /By placing an order, accepting a quotation/, 'Intro paragraph should remain removed');
  });

  it('uses BrowserRouter for clean URLs without # hash', () => {
    const app = read('src/App.tsx');
    assert.match(app, /BrowserRouter/);
    assert.doesNotMatch(app, /HashRouter/);
  });

  it('configures Footer legal links, 6 core sectors, and dual phone numbers', () => {
    const footer = read('src/components/common/Footer/Footer.tsx');
    const branding = read('src/constants/branding.ts');

    assert.match(footer, /Privacy Policy/);
    assert.match(footer, /Terms of Service/);
    assert.match(footer, /Sitemap/);

    for (const sectorPath of [
      '/sectors/smart-living',
      '/sectors/industrial-automation',
      '/sectors/solar-solution',
      '/sectors/skill-development',
      '/sectors/robot-services',
      '/sectors/fabrication',
    ]) {
      assert.ok(footer.includes(sectorPath), `Footer missing sector route: ${sectorPath}`);
    }

    assert.ok(branding.includes('9585076764'));
    assert.ok(branding.includes('9585076765'));
  });
});
