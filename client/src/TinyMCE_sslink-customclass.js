/* global tinymce, window */
import i18n from 'i18n';
import TinyMCEActionRegistrar from 'lib/TinyMCEActionRegistrar';
import React from 'react';
import { createRoot } from 'react-dom/client';
import ReactDOM from 'react-dom';
import jQuery from 'jquery';
import ShortcodeSerialiser from 'lib/ShortcodeSerialiser';
import {createInsertLinkModal} from 'containers/InsertLinkModal/InsertLinkModal';
import {loadComponent} from 'lib/Injector';
import 'lang/en.js';

const commandName = 'sslinkcustomclass';

TinyMCEActionRegistrar
    .addAction('sslink', {
        text: i18n._t('Admin.LINKLABEL_CUSTOMCLASS', 'Link to custom class'),
        // eslint-disable-next-line no-console
        onclick: (editor) => editor.execCommand(commandName),
        priority: 51,
    })
    .addCommandWithUrlTest(commandName, /^tel:/);

const plugin = {
    init(editor) {
        editor.addCommand(commandName, () => {
           
            const field = window.jQuery(`#${editor.id}`).entwine('ss');
           
            field.openLinkCustomClassDiaglog();
        });
    },
};

const modalId = 'insert-link__dialog-wrapper--customclass';
const sectionConfigKey = 'SilverStripe\\Admin\\LeftAndMain';
const formName = 'EditorCustomClass';

const InsertLinkCustomClassModal = loadComponent(createInsertLinkModal(sectionConfigKey, formName));

jQuery.entwine('ss', ($) => {
    $('textarea.htmleditor').entwine({
        openLinkCustomClassDiaglog() {
            let dialog = $(`#${modalId}`);

            if (!dialog.length) {
                dialog = $(`<div id="${modalId}" />`);
                $('body').append(dialog);
            }
            dialog.addClass('insert-link__dialog-wrapper');

            dialog.setElement(this);
            dialog.open();
        },
    });
   
    /**
     * Assumes that $('.insert-link__dialog-wrapper').entwine({}); is defined for shared functions
     */
    $(`#${modalId}`).entwine({
        renderModal(isOpen) {
            const handleHide = () => this.close();
            const handleInsert = (...args) => this.handleInsert(...args);
            const attrs = this.getOriginalAttributes();
            const selection = tinymce.activeEditor.selection;
            const selectionContent = selection.getContent() || '';
            const tagName = selection.getNode().tagName;
            const requireLinkText = tagName !== 'A' && selectionContent.trim() === '';
          
            ReactDOM.render(
                <InsertLinkCustomClassModal
                    isOpen={isOpen}
                    onInsert={handleInsert}
                    onClosed={handleHide}
                    title={i18n._t('Admin.LINK_CUSTOMCLASS', 'Insert custom class')}
                    bodyClassName="modal__dialog"
                    className="insert-link__dialog-wrapper--customclass"
                    fileAttributes={attrs}
                    identifier="Admin.InsertLinkCustomClassModal"
                    requireLinkText={requireLinkText}
                />,
                this[0]
            );

        },

        getOriginalAttributes: function getOriginalAttributes() {
            var editor = this.getElement().getEditor();
            var node = $(editor.getSelectedNode());

            var hrefParts = (node.attr('href') || '').split('#');
        
            var attrs = {
                PageID: 0,
                Anchor: hrefParts[1] || '',
                Description: node.attr('title'),
                TargetBlank: !!node.attr('target'),
                CustomAdditionalClass: node.attr('class') || '',
                CustomClass: '',
                CustomClassSize: '',
                CustomIconBefore: node.attr('data-before') || '',
                CustomIconAfter: node.attr('data-after') || ''
            };

            var shortcode = _ShortcodeSerialiser2.default.match('sitetree_link', false, hrefParts[0]);
            if (shortcode) {
                attrs.PageID = shortcode.properties.id ? parseInt(shortcode.properties.id, 10) : 0;
            } else {
                // If not a sitetree link, treat as external
                attrs.ExternalURL = hrefParts[0];
            }

            var classList = (node.attr('class') || '').split(' ');
           

            classList.forEach(function(className) {               
                if (['btn--default', 'btn--simple', 'btn--inverted', 'btn--secondary'].includes(className)) {
                    attrs.CustomClass += 'btn ' + className;
                }
                if (['medium', 'small', 'large'].includes(className)) {
                    attrs.CustomClassSize = className;
                }
            });

            return attrs;
        },

        buildAttributes: function buildAttributes(data) {
            var shortcode = _ShortcodeSerialiser2.default.serialise({
                name: 'sitetree_link',
                properties: { id: data.PageID }
            }, true);

            var anchor = data.Anchor && data.Anchor.length ? '#' + data.Anchor : '';
            var href = '';

            if(data.ExternalURL != '' && data.ExternalURL !== null){
                href = '' + data.ExternalURL + anchor;
            } else {
                href = '' + shortcode + anchor;
            }

            var customclassParams = '';
            if(data.CustomClass != '' && data.CustomClass !== null){
                customclassParams = data.CustomClass;
            }
            
            if(data.CustomClassSize != '' && data.CustomClassSize !== null){
                customclassParams = customclassParams+' '+data.CustomClassSize;
            }

            if(data.CustomClassIcon != '' && data.CustomClassIcon !== null){
                customclassParams = customclassParams+' '+data.CustomClassIcon;
            }
            
            return {
                href: href,
                target: data.TargetBlank ? '_blank' : '',
                title: data.Description,
                class: customclassParams || '',
                'data-before': data.CustomIconBefore || '', // Add data-before attribute
                'data-after': data.CustomIconAfter || ''    // Add data-after attribute
            };
        },
    });
});

// Adds the plugin class to the list of available TinyMCE plugins
tinymce.PluginManager.add(commandName, (editor) => plugin.init(editor));
export default plugin;