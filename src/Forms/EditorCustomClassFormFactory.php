<?php

namespace RobbyAhn\CustomClass\Forms;

use SilverStripe\Admin\Forms\LinkFormFactory;
use SilverStripe\CMS\Model\SiteTree;
use SilverStripe\Forms\CheckboxField;
use SilverStripe\Forms\DropdownField;
use SilverStripe\Forms\FieldList;
use SilverStripe\Forms\RequiredFields;
use SilverStripe\Forms\TextField;
use SilverStripe\Forms\TreeDropdownField;
use SilverStripe\Forms\LiteralField;

class EditorCustomClassFormFactory extends LinkFormFactory
{
    protected function getFormFields($controller, $name, $context)
    {
        $fields = FieldList::create([
            TreeDropdownField::create(
                'PageID',
                _t(__CLASS__.'.SELECT_PAGE', 'Select a page'),
                SiteTree::class,
                'ID',
                'TreeTitle'
            )
                ->setTitleField('MenuTitle')
                ->setHasEmptyDefault(true),
            TextField::create(
                'Description',
                _t(__CLASS__.'.LINKDESCR', 'Link description')
            ),
            CheckboxField::create(
                'TargetBlank',
                _t(__CLASS__.'.LINKOPENNEWWIN', 'Open in new window/tab')
            ),
            TextField::create(
                'ExternalURL',
                _t(__CLASS__ . '.CUSTOMEXTLINK', 'External Link')
            ),          
            DropdownField::create(
                'CustomClass',
                _t(__CLASS__ . '.CUSTOMCLASSLINKCLASS', 'Button Type'),
                [
                    '' => 'None',
                    'btn btn--default' => 'Default Button',
                    'btn btn--simple' => 'Simple Button',
                    'btn btn--inverted' => 'Inverted Button',
                    'btn btn--secondary' => 'Secondary Button',
                    'btn btn--mymsd' => 'MyMSD Login Button',
                ]
            )->setEmptyString('Select button type'),
            DropdownField::create(
                'CustomClassSize', 
                _t(__CLASS__ . '.CUSTOMCLASSLINKCLASS', 'Button Size'),
                [
                    '' => 'None',
                    'medium' => 'Default',
                    'small' => 'Small',
                    'large' => 'Large',
                ]
            )->setEmptyString('Select button type'),
            DropdownField::create(
                'CustomIconBefore',
                _t(__CLASS__ . '.CUSTOMCLASSICONBEFORE', 'Prefix Icon'), 
                [              
                    '' => 'None',
                    'edit_square' => 'edit_square',
                    'keyboard_arrow_right' => 'keyboard_arrow_right',
                    'check' => 'check',
                    'close' => 'close',
                    'read_more' => 'read_more',
                ]
            )->setEmptyString('Select button icons'),
            DropdownField::create(
                'CustomIconAfter',
                _t(__CLASS__ . '.CUSTOMCLASSICONAFTER', 'Postfix Icon'),                 
                 [    
                    '' => 'None',
                    'edit_square' => 'edit_square',
                    'keyboard_arrow_right' => 'keyboard_arrow_right',
                    'check' => 'check',
                    'close' => 'close',
                    'read_more' => 'read_more',
                ]
            )->setEmptyString('Select button after icons'),
            LiteralField::create(
                'CustomAdditionalClassInfo',
                '<div><p>Material icons <a href="https://fonts.google.com/icons" target="_blank">https://fonts.google.com/icons</a></p></div>'
            ),
            TextField::create(
                'CustomAdditionalClass',
                _t(__CLASS__ . '.CUSTOMADDITIONALCLASSLINKCLASS', 'Read only - Class list')
            )->setReadonly(true),
        ]);

        if ($context['RequireLinkText']) {
            $fields->insertAfter('PageID', TextField::create('Text', _t(__CLASS__.'.LINKTEXT', 'Link text')));
        }

        $this->extend('updateFormFields', $fields, $controller, $name, $context);

        return $fields;
    }

    protected function getValidator($controller, $name, $context)
    {
        if ($context['RequireLinkText']) {
            return RequiredFields::create('Text');
        }

        return null;
    }
}
