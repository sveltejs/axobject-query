// Modified from https://github.com/A11yance/axobject-query
import { expect, test } from 'vitest';
import elementAXObjects from '../../src/elementAXObjectMap.js';

const entries_list = [
	[{ name: 'abbr' }, ['AbbrRole']],
	[{ name: 'article' }, ['ArticleRole']],
	[{ name: 'audio' }, ['AudioRole']],
	[{ name: 'blockquote' }, ['BlockquoteRole']],
	[{ name: 'button' }, ['ButtonRole']],
	[{ name: 'canvas' }, ['CanvasRole']],
	[{ name: 'caption' }, ['CaptionRole']],
	[{ name: 'td' }, ['CellRole']],
	[
		{ attributes: [{ name: 'type', value: 'checkbox' }], name: 'input' },
		['CheckBoxRole', 'SwitchRole']
	],
	[{ attributes: [{ name: 'type', value: 'color' }], name: 'input' }, ['ColorWellRole']],
	[{ name: 'th' }, ['ColumnHeaderRole']],
	[{ name: 'select' }, ['ComboBoxRole', 'ListBoxRole']],
	[{ attributes: [{ name: 'type', value: 'date' }], name: 'input' }, ['DateRole']],
	[{ attributes: [{ name: 'type', value: 'datetime' }], name: 'input' }, ['DateTimeRole']],
	[{ name: 'dfn' }, ['DefinitionRole']],
	[{ name: 'dd' }, ['DescriptionListDetailRole']],
	[{ name: 'dl' }, ['DescriptionListRole']],
	[{ name: 'dt' }, ['DescriptionListTermRole']],
	[{ name: 'details' }, ['DetailsRole']],
	[{ name: 'dialog' }, ['DialogRole']],
	[{ name: 'dir' }, ['DirectoryRole']],
	[{ constraints: ['scoped to a details element'], name: 'summary' }, ['DisclosureTriangleRole']],
	[{ name: 'div' }, ['DivRole']],
	[{ name: 'embed' }, ['EmbeddedObjectRole']],
	[{ name: 'figcaption' }, ['FigcaptionRole']],
	[{ name: 'figure' }, ['FigureRole']],
	[{ name: 'footer' }, ['FooterRole']],
	[{ name: 'form' }, ['FormRole']],
	[{ name: 'h1' }, ['HeadingRole']],
	[{ name: 'h2' }, ['HeadingRole']],
	[{ name: 'h3' }, ['HeadingRole']],
	[{ name: 'h4' }, ['HeadingRole']],
	[{ name: 'h5' }, ['HeadingRole']],
	[{ name: 'h6' }, ['HeadingRole']],
	[{ name: 'iframe' }, ['IframeRole']],
	[{ attributes: [{ name: 'usemap' }], name: 'img' }, ['ImageMapRole']],
	[{ name: 'img' }, ['ImageRole']],
	[{ name: 'input' }, ['InlineTextBoxRole', 'TextFieldRole']],
	[{ attributes: [{ name: 'type', value: 'time' }], name: 'input' }, ['InputTimeRole']],
	[{ name: 'label' }, ['LabelRole']],
	[{ name: 'legend' }, ['LegendRole']],
	[{ name: 'br' }, ['LineBreakRole']],
	[{ attributes: [{ name: 'href' }], name: 'a' }, ['LinkRole']],
	[{ name: 'option' }, ['ListBoxOptionRole']],
	[{ name: 'datalist' }, ['ListBoxRole']],
	[{ name: 'li' }, ['ListItemRole']],
	[{ name: 'ul' }, ['ListRole']],
	[{ name: 'ol' }, ['ListRole']],
	[{ name: 'main' }, ['MainRole']],
	[{ name: 'mark' }, ['MarkRole']],
	[{ name: 'marquee' }, ['MarqueeRole']],
	[{ name: 'menuitem' }, ['MenuItemRole']],
	[{ name: 'menu' }, ['MenuRole']],
	[{ name: 'meter' }, ['MeterRole']],
	[{ name: 'nav' }, ['NavigationRole']],
	[{ name: 'p' }, ['ParagraphRole']],
	[{ name: 'pre' }, ['PreRole']],
	[{ name: 'progress' }, ['ProgressIndicatorRole']],
	[{ attributes: [{ name: 'type', value: 'radio' }], name: 'input' }, ['RadioButtonRole']],
	[{ attributes: [{ name: 'scope', value: 'row' }], name: 'th' }, ['RowHeaderRole']],
	[{ name: 'tr' }, ['RowRole']],
	[{ name: 'ruby' }, ['RubyRole']],
	[{ attributes: [{ name: 'type', value: 'search' }], name: 'input' }, ['SearchBoxRole']],
	[{ attributes: [{ name: 'type', value: 'range' }], name: 'input' }, ['SliderRole']],
	[{ attributes: [{ name: 'type', value: 'number' }], name: 'input' }, ['SpinButtonRole']],
	[{ name: 'table' }, ['TableRole']],
	[{ name: 'textarea' }, ['TextAreaRole']],
	[{ attributes: [{ name: 'type', value: 'text' }], name: 'input' }, ['TextFieldRole']],
	[{ name: 'time' }, ['TimeRole']],
	[{ name: 'video' }, ['VideoRole']]
];

test('entries', () => {
	expect(elementAXObjects.entries()).toEqual(entries_list);
});

test('get finds each concept by value', () => {
	for (const [key, axobjects] of elementAXObjects.entries()) {
		expect(elementAXObjects.get(structuredClone(key))).toBe(axobjects);
	}
});

test('unknown elements', () => {
	expect(elementAXObjects.get({ name: 'fake element' })).toBeUndefined();
	expect(elementAXObjects.has({ name: 'fake element' })).toBe(false);
});
