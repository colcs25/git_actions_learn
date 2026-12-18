import * as core from '@actions/core'
import * as github from '@actions/github'
import * as exec from '@actions/exec'

function run() {
    // Get input values
  const bucket = core.getInput('bucket', { required: true });
  const bucketRegion =core.getInput('bucket-region', { required: true });
  const distFolder = core.getInput('dist-folder', { required: true });

  // Upload files to S3 bucket
  const s3Uri = `s3://${bucket}`;
  exec.exec(`aws s3 sync ${distFolder} ${s3Uri} --region ${bucketRegion}`);

  //Output the website URL

  const websiteUrl = `http://${bucket}.s3-website-${bucketRegion}.amazonaws.com`;
  core.setOutput('website-url', websiteUrl);
}
run();