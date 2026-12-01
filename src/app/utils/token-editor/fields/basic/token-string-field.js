/**
 * Token string field of the tokens editor.
 *
 * @author Michał Borzęcki, Jakub Liput
 * @copyright (C) 2024 ACK CYFRONET AGH
 * @copyright (C) 2026 Onedata (onedata.org)
 * @license This software is released under the MIT license cited in 'LICENSE.txt'.
 */

import { computed } from '@ember/object';
import { reads } from '@ember/object/computed';
import ClipboardSecretField from 'onedata-gui-common/utils/form-component/clipboard-secret-field';

export const TokenStringField = ClipboardSecretField.extend({
  /**
   * @override
   */
  name: 'tokenString',

  /**
   * @override
   */
  type: 'textarea',

  /**
   * @override
   */
  defaultValue: '',

  disablePreviewSelection: true,

  /**
   * Number of visible characters on front and end of string.
   * @type {number}
   */
  tailCharsNumber: 10,

  /**
   * Dummy string inserted after visible prefix and before visible suffix.
   * @type {string}
   */
  middleFiller: '...',

  /**
   * Dummy string to display if lentgh of value is too short for semi-secret display.
   * @type {string}
   */
  shortPlaceholder: '••••••',

  displayedText: computed(
    'value',
    'tailCharsNumber',
    'middleFiller',
    'shortPlaceholder',
    function displayedText() {
      const value = this.value;
      if (value && value.length >= 2 * this.tailCharsNumber + this.middleFiller.length) {
        return `${value.slice(0, this.tailCharsNumber)}${this.middleFiller}${value.slice(-this.tailCharsNumber)}`;
      } else {
        return this.shortPlaceholder;
      }
    }
  ),

  /**
   * @override
   */
  isVisible: reads('isInViewMode'),
});
