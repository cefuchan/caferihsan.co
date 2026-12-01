/** Give Markdown links the same build-time keyboard frame as UI components. */
export default {
  name: 'selection-links',
  element: {
    filter: ['a'],
    visit(node, context) {
      const classes = Array.isArray(node.properties.className) ? node.properties.className : [];
      if (classes.includes('focus-frame')) return;
      context.setProperty(node, 'className', [...classes, 'focus-frame']);
      context.appendChild(node, { type: 'element', tagName: 'span', properties: { className: ['selection-corners'], ariaHidden: 'true' }, children: [{ type: 'element', tagName: 'span', properties: {}, children: [] }] });
    },
  },
};
