**{{ page.atom }} visualisation widget**
Developers can put a widget on their website that shows {{ page.atom }} of interest, or a part of it, and obtain the same result as in the "Visualize" tab in {{ page.portal }}.
To add a widget visualising your {{ page.atom }} in your HTML page, copy the code from the Widget page of your {{ page.atom }} of interest. Here is an example, where `https://portal.example.org` is the address of the web interface of the portal:
```html
<iframe frameborder="0" src="https://portal.example.org/widgets/visualization?ontology=ACRONYM&class=CLASS_URI&apikey=YOUR_API_KEY"></iframe>
```