namespace Patterns129.Creational;

public class Document : ICloneable
{
    public string Title { get; set; } = "";
    public string Content { get; set; } = "";
    public List<string> Tags { get; set; } = new();

    public object Clone()
    {
        var clone = new Document
        {
            Title = Title,
            Content = Content,
            Tags = new List<string>(Tags) // deep copy of list
        };
        return clone;
    }

    public Document CloneDocument() => (Document)Clone();
}
