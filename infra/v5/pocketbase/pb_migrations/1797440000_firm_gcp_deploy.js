/// <reference path="../pb_data/types.d.ts" />
// Add dedicated-project deployment details to the console's firm registry.
migrate((app) => {
  const firms = app.findCollectionByNameOrId('ns_firms');
  const addIfMissing = (field) => { if (!firms.fields.getByName(field.name)) firms.fields.add(new Field(field)); };
  addIfMissing({ name: 'deployment_mode', type: 'select', maxSelect: 1, values: ['shared', 'gcp'], required: true });
  addIfMissing({ name: 'project_id', type: 'text', max: 30 });
  addIfMissing({ name: 'region', type: 'text', max: 40 });
  addIfMissing({ name: 'zone', type: 'text', max: 50 });
  addIfMissing({ name: 'machine_type', type: 'text', max: 40 });
  addIfMissing({ name: 'boot_disk_gb', type: 'number', onlyInt: true });
  addIfMissing({ name: 'letsencrypt_email', type: 'email' });
  addIfMissing({ name: 'instance_name', type: 'text', max: 63 });
  addIfMissing({ name: 'external_ip', type: 'text', max: 45 });
  addIfMissing({ name: 'firm_url', type: 'url', max: 500 });
  app.save(firms);
  app.db().newQuery("UPDATE ns_firms SET deployment_mode = 'shared' WHERE deployment_mode = ''").execute();
}, (app) => {
  const firms = app.findCollectionByNameOrId('ns_firms');
  for (const name of ['firm_url', 'external_ip', 'instance_name', 'letsencrypt_email', 'boot_disk_gb', 'machine_type', 'zone', 'region', 'project_id', 'deployment_mode']) {
    try { firms.fields.removeByName(name); } catch (_) {}
  }
  app.save(firms);
});
