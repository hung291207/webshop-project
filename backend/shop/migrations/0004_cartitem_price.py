from django.db import migrations, models


def copy_prices(apps, schema_editor):
    CartItem = apps.get_model("shop", "CartItem")
    for entry in CartItem.objects.select_related("item"):
        entry.price = entry.item.price
        entry.save(update_fields=["price"])


class Migration(migrations.Migration):
    dependencies = [("shop", "0003_item_buyer")]

    operations = [
        migrations.AddField(
            model_name="cartitem",
            name="price",
            field=models.DecimalField(max_digits=10, decimal_places=2, null=True),
        ),
        migrations.RunPython(copy_prices, migrations.RunPython.noop),
        migrations.AlterField(
            model_name="cartitem",
            name="price",
            field=models.DecimalField(max_digits=10, decimal_places=2),
        ),
    ]
