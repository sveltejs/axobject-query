// Modified from https://github.com/A11yance/axobject-query
/** @type {import('../types.js').AXObjectDefinitions} */
const objects = [
  ['AbbrRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'abbr',
        },
      },
    ],
    type: 'structure',
  }],
  ['AlertDialogRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'alertdialog',
        },
      },
    ],
    type: 'window',
  }],
  ['AlertRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'alert',
        },
      },
    ],
    type: 'structure',
  }],
  ['AnnotationRole', {
    relatedConcepts: [],
    type: 'structure',
  }],
  ['ApplicationRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'application',
        },
      },
    ],
    type: 'window',
  }],
  ['ArticleRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'article',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'article',
        },
      },
    ],
    type: 'structure',
  }],
  ['AudioRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'audio',
        },
      },
    ],
    type: 'widget',
  }],
  ['BannerRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'banner',
        },
      },
    ],
    type: 'structure',
  }],
  ['BlockquoteRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'blockquote',
        },
      },
    ],
    type: 'structure',
  }],
  ['BusyIndicatorRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          attributes: [
            {
              name: 'aria-busy',
              value: 'true',
            },
          ],
        },
      },
    ],
    type: 'widget',
  }],
  ['ButtonRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'button',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'button',
        },
      },
    ],
    type: 'widget',
  }],
  ['CanvasRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'canvas',
        },
      },
    ],
    type: 'widget',
  }],
  ['CaptionRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'caption',
        },
      },
    ],
    type: 'structure',
  }],
  ['CellRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'cell',
        },
      },
      {
        module: 'ARIA',
        concept: {
          name: 'gridcell',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'td',
        },
      },
    ],
    type: 'widget',
  }],
  ['CheckBoxRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'checkbox',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'input',
          attributes: [
            {
              name: 'type',
              value: 'checkbox',
            },
          ],
        },
      },
    ],
    type: 'widget',
  }],
  ['ColorWellRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'input',
          attributes: [
            {
              name: 'type',
              value: 'color',
            },
          ],
        },
      },
    ],
    type: 'widget',
  }],
  ['ColumnHeaderRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'columnheader',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'th',
        },
      },
    ],
    type: 'widget',
  }],
  ['ColumnRole', {
    relatedConcepts: [],
    type: 'structure',
  }],
  ['ComboBoxRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'combobox',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'select',
        },
      },
    ],
    type: 'widget',
  }],
  ['ComplementaryRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'complementary',
        },
      },
    ],
    type: 'structure',
  }],
  ['ContentInfoRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'structureinfo',
        },
      },
    ],
    type: 'structure',
  }],
  ['DateRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'input',
          attributes: [
            {
              name: 'type',
              value: 'date',
            },
          ],
        },
      },
    ],
    type: 'widget',
  }],
  ['DateTimeRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'input',
          attributes: [
            {
              name: 'type',
              value: 'datetime',
            },
          ],
        },
      },
    ],
    type: 'widget',
  }],
  ['DefinitionRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'dfn',
        },
      },
    ],
    type: 'structure',
  }],
  ['DescriptionListDetailRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'dd',
        },
      },
    ],
    type: 'structure',
  }],
  ['DescriptionListRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'dl',
        },
      },
    ],
    type: 'structure',
  }],
  ['DescriptionListTermRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'dt',
        },
      },
    ],
    type: 'structure',
  }],
  ['DetailsRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'details',
        },
      },
    ],
    type: 'structure',
  }],
  ['DialogRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'dialog',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'dialog',
        },
      },
    ],
    type: 'window',
  }],
  ['DirectoryRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'directory',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'dir',
        },
      },
    ],
    type: 'structure',
  }],
  ['DisclosureTriangleRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          constraints: [
            'scoped to a details element',
          ],
          name: 'summary',
        },
      },
    ],
    type: 'widget',
  }],
  ['DivRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'div',
        },
      },
    ],
    type: 'generic',
  }],
  ['DocumentRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'document',
        },
      },
    ],
    type: 'structure',
  }],
  ['EmbeddedObjectRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'embed',
        },
      },
    ],
    type: 'widget',
  }],
  ['FeedRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'feed',
        },
      },
    ],
    type: 'structure',
  }],
  ['FigcaptionRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'figcaption',
        },
      },
    ],
    type: 'structure',
  }],
  ['FigureRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'figure',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'figure',
        },
      },
    ],
    type: 'structure',
  }],
  ['FooterRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'footer',
        },
      },
    ],
    type: 'structure',
  }],
  ['FormRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'form',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'form',
        },
      },
    ],
    type: 'structure',
  }],
  ['GridRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'grid',
        },
      },
    ],
    type: 'widget',
  }],
  ['GroupRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'group',
        },
      },
    ],
    type: 'structure',
  }],
  ['HeadingRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'heading',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'h1',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'h2',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'h3',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'h4',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'h5',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'h6',
        },
      },
    ],
    type: 'structure',
  }],
  ['IframePresentationalRole', {
    relatedConcepts: [],
    type: 'window',
  }],
  ['IframeRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'iframe',
        },
      },
    ],
    type: 'window',
  }],
  ['IgnoredRole', {
    relatedConcepts: [],
    type: 'structure',
  }],
  ['ImageMapLinkRole', {
    relatedConcepts: [],
    type: 'widget',
  }],
  ['ImageMapRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'img',
          attributes: [
            {
              name: 'usemap',
            },
          ],
        },
      },
    ],
    type: 'structure',
  }],
  ['ImageRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'img',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'img',
        },
      },
    ],
    type: 'structure',
  }],
  ['InlineTextBoxRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'input',
        },
      },
    ],
    type: 'widget',
  }],
  ['InputTimeRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'input',
          attributes: [
            {
              name: 'type',
              value: 'time',
            },
          ],
        },
      },
    ],
    type: 'widget',
  }],
  ['LabelRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'label',
        },
      },
    ],
    type: 'structure',
  }],
  ['LegendRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'legend',
        },
      },
    ],
    type: 'structure',
  }],
  ['LineBreakRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'br',
        },
      },
    ],
    type: 'structure',
  }],
  ['LinkRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'link',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'a',
          attributes: [
            {
              name: 'href',
            },
          ],
        },
      },
    ],
    type: 'widget',
  }],
  ['ListBoxOptionRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'option',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'option',
        },
      },
    ],
    type: 'widget',
  }],
  ['ListBoxRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'listbox',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'datalist',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'select',
        },
      },
    ],
    type: 'widget',
  }],
  ['ListItemRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'listitem',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'li',
        },
      },
    ],
    type: 'structure',
  }],
  ['ListMarkerRole', {
    relatedConcepts: [],
    type: 'structure',
  }],
  ['ListRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'list',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'ul',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'ol',
        },
      },
    ],
    type: 'structure',
  }],
  ['LogRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'log',
        },
      },
    ],
    type: 'structure',
  }],
  ['MainRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'main',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'main',
        },
      },
    ],
    type: 'structure',
  }],
  ['MarkRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'mark',
        },
      },
    ],
    type: 'structure',
  }],
  ['MarqueeRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'marquee',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'marquee',
        },
      },
    ],
    type: 'structure',
  }],
  ['MathRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'math',
        },
      },
    ],
    type: 'structure',
  }],
  ['MenuBarRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'menubar',
        },
      },
    ],
    type: 'structure',
  }],
  ['MenuButtonRole', {
    relatedConcepts: [],
    type: 'widget',
  }],
  ['MenuItemRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'menuitem',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'menuitem',
        },
      },
    ],
    type: 'widget',
  }],
  ['MenuItemCheckBoxRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'menuitemcheckbox',
        },
      },
    ],
    type: 'widget',
  }],
  ['MenuItemRadioRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'menuitemradio',
        },
      },
    ],
    type: 'widget',
  }],
  ['MenuListOptionRole', {
    relatedConcepts: [],
    type: 'widget',
  }],
  ['MenuListPopupRole', {
    relatedConcepts: [],
    type: 'widget',
  }],
  ['MenuRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'menu',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'menu',
        },
      },
    ],
    type: 'structure',
  }],
  ['MeterRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'meter',
        },
      },
    ],
    type: 'structure',
  }],
  ['NavigationRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'navigation',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'nav',
        },
      },
    ],
    type: 'structure',
  }],
  ['NoneRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'none',
        },
      },
    ],
    type: 'structure',
  }],
  ['NoteRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'note',
        },
      },
    ],
    type: 'structure',
  }],
  ['OutlineRole', {
    relatedConcepts: [],
    type: 'structure',
  }],
  ['ParagraphRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'p',
        },
      },
    ],
    type: 'structure',
  }],
  ['PopUpButtonRole', {
    relatedConcepts: [],
    type: 'widget',
  }],
  ['PreRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'pre',
        },
      },
    ],
    type: 'structure',
  }],
  ['PresentationalRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'presentation',
        },
      },
    ],
    type: 'structure',
  }],
  ['ProgressIndicatorRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'progressbar',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'progress',
        },
      },
    ],
    type: 'structure',
  }],
  ['RadioButtonRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'radio',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'input',
          attributes: [
            {
              name: 'type',
              value: 'radio',
            },
          ],
        },
      },
    ],
    type: 'widget',
  }],
  ['RadioGroupRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'radiogroup',
        },
      },
    ],
    type: 'structure',
  }],
  ['RegionRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'region',
        },
      },
    ],
    type: 'structure',
  }],
  ['RootWebAreaRole', {
    relatedConcepts: [],
    type: 'structure',
  }],
  ['RowHeaderRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'rowheader',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'th',
          attributes: [
            {
              name: 'scope',
              value: 'row',
            },
          ],
        },
      },
    ],
    type: 'widget',
  }],
  ['RowRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'row',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'tr',
        },
      },
    ],
    type: 'structure',
  }],
  ['RubyRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'ruby',
        },
      },
    ],
    type: 'structure',
  }],
  ['RulerRole', {
    relatedConcepts: [],
    type: 'structure',
  }],
  ['ScrollAreaRole', {
    relatedConcepts: [],
    type: 'structure',
  }],
  ['ScrollBarRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'scrollbar',
        },
      },
    ],
    type: 'widget',
  }],
  ['SeamlessWebAreaRole', {
    relatedConcepts: [],
    type: 'structure',
  }],
  ['SearchRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'search',
        },
      },
    ],
    type: 'structure',
  }],
  ['SearchBoxRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'searchbox',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'input',
          attributes: [
            {
              name: 'type',
              value: 'search',
            },
          ],
        },
      },
    ],
    type: 'widget',
  }],
  ['SliderRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'slider',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'input',
          attributes: [
            {
              name: 'type',
              value: 'range',
            },
          ],
        },
      },
    ],
    type: 'widget',
  }],
  ['SliderThumbRole', {
    relatedConcepts: [],
    type: 'structure',
  }],
  ['SpinButtonRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'spinbutton',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'input',
          attributes: [
            {
              name: 'type',
              value: 'number',
            },
          ],
        },
      },
    ],
    type: 'widget',
  }],
  ['SpinButtonPartRole', {
    relatedConcepts: [],
    type: 'structure',
  }],
  ['SplitterRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'separator',
        },
      },
    ],
    type: 'widget',
  }],
  ['StaticTextRole', {
    relatedConcepts: [],
    type: 'structure',
  }],
  ['StatusRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'status',
        },
      },
    ],
    type: 'structure',
  }],
  ['SVGRootRole', {
    relatedConcepts: [],
    type: 'structure',
  }],
  ['SwitchRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'switch',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'input',
          attributes: [
            {
              name: 'type',
              value: 'checkbox',
            },
          ],
        },
      },
    ],
    type: 'widget',
  }],
  ['TabGroupRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'tablist',
        },
      },
    ],
    type: 'structure',
  }],
  ['TabRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'tab',
        },
      },
    ],
    type: 'widget',
  }],
  ['TableHeaderContainerRole', {
    relatedConcepts: [],
    type: 'structure',
  }],
  ['TableRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'table',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'table',
        },
      },
    ],
    type: 'structure',
  }],
  ['TabListRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'tablist',
        },
      },
    ],
    type: 'structure',
  }],
  ['TabPanelRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'tabpanel',
        },
      },
    ],
    type: 'structure',
  }],
  ['TermRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'term',
        },
      },
    ],
    type: 'structure',
  }],
  ['TextAreaRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          attributes: [
            {
              name: 'aria-multiline',
              value: 'true',
            },
          ],
          name: 'textbox',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'textarea',
        },
      },
    ],
    type: 'widget',
  }],
  ['TextFieldRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'textbox',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'input',
        },
      },
      {
        module: 'HTML',
        concept: {
          name: 'input',
          attributes: [
            {
              name: 'type',
              value: 'text',
            },
          ],
        },
      },
    ],
    type: 'widget',
  }],
  ['TimeRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'time',
        },
      },
    ],
    type: 'structure',
  }],
  ['TimerRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'timer',
        },
      },
    ],
    type: 'structure',
  }],
  ['ToggleButtonRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          attributes: [
            {
              name: 'aria-pressed',
            },
          ],
        },
      },
    ],
    type: 'widget',
  }],
  ['ToolbarRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'toolbar',
        },
      },
    ],
    type: 'structure',
  }],
  ['TreeRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'tree',
        },
      },
    ],
    type: 'widget',
  }],
  ['TreeGridRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'treegrid',
        },
      },
    ],
    type: 'widget',
  }],
  ['TreeItemRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'treeitem',
        },
      },
    ],
    type: 'widget',
  }],
  ['UserInterfaceTooltipRole', {
    relatedConcepts: [
      {
        module: 'ARIA',
        concept: {
          name: 'tooltip',
        },
      },
    ],
    type: 'structure',
  }],
  ['VideoRole', {
    relatedConcepts: [
      {
        module: 'HTML',
        concept: {
          name: 'video',
        },
      },
    ],
    type: 'widget',
  }],
  ['WebAreaRole', {
    relatedConcepts: [],
    type: 'structure',
  }],
  ['WindowRole', {
    relatedConcepts: [],
    type: 'window',
  }],
];

export default objects;
