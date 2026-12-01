import { expect } from 'chai';
import { describe, it, afterEach } from 'mocha';
import { TokenStringField } from 'onezone-gui/utils/token-editor/fields/basic/token-string-field';

describe('Unit | Utility | token-string-field', function () {
  afterEach(function () {
    this.field?.destroy();
  });

  it('shows 10 characters from both ends of a long token by default', function () {
    this.field = TokenStringField.create({ value: '0123456789hiddenABCDEFGHIJ' });

    expect(this.field.displayedText).to.equal('0123456789...ABCDEFGHIJ');
  });

  it('masks token values that are not longer than the visible prefix and suffix threshold', function () {
    this.field = TokenStringField.create({
      value: '0123456789abc',
      tailCharsNumber: 7,
    });

    expect(this.field.displayedText).to.equal('••••••');
  });

  it('uses the configured edge length and middle filler', function () {
    this.field = TokenStringField.create({
      value: 'abcdefghijklmnopqrst',
      tailCharsNumber: 4,
      middleFiller: '---',
    });

    expect(this.field.displayedText).to.equal('abcd---qrst');
  });
});
